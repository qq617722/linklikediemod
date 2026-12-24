"""Tiny local-only server for PersonalSite.

Adds a read-only Wallpaper Engine info endpoint and an on-demand short-loop
capture (PrintWindow) endpoint. Everything binds to 127.0.0.1 and stays local.
"""
from __future__ import annotations

import argparse
import copy
import ctypes
import ctypes.wintypes as wt
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
import uuid
import zipfile
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parent
CACHE = ROOT / "cache"
CACHE.mkdir(exist_ok=True)
WE_INFO_PATH = CACHE / "wallpaper-engine-info.json"
WE_LOOP_PATH = CACHE / "wallpaper-engine-loop.webp"
CAPTURE_LOCK = threading.Lock()
TITLE_PREFIX = "WPE PersonalSite Capture"
CONTENT_PATH = ROOT / "content.js"
CONTENT_BACKUP_DIR = CACHE / "content-backups"
CONTENT_BACKUP_LIMIT = 20
CONTENT_MAX_BYTES = 512 * 1024
CONTENT_LOCK = threading.Lock()
CONTENT_ACCENTS = {"mint", "sunset", "aqua", "lavender", "sky", "rose"}
PUBLISH_ROOT = ROOT / "published"
PUBLISH_GUEST_DIR = PUBLISH_ROOT / "guest-site"
PUBLISH_GUEST_ZIP = PUBLISH_ROOT / "guest-site.zip"
PUBLISH_SESSION_DIR = CACHE / "publish-sessions"
PUBLISH_SESSION_MAX_AGE = 6 * 60 * 60
PUBLISH_LOCAL_KEYS = {
    "personal-site-home-v1", "personal-site-ocs-v1", "personal-site-commissions-v1",
    "personal-site-commission-view-v1", "personal-site-commission-tags-v1", "personal-site-gallery-v1", "personal-site-gallery-tags-v1", "personal-site-gallery-view-v1", "personal-site-music-v1", "personal-site-music-state-v1", "personal-site-novels-v1",
}
PUBLISH_ASSET_MAX_BYTES = 200 * 1024 * 1024
PUBLISH_TOTAL_MAX_BYTES = 2 * 1024 * 1024 * 1024
PUBLISH_MAX_ASSETS = 500
PUBLISH_META_MAX_BYTES = 16 * 1024 * 1024
PUBLISH_SESSIONS = {}
PUBLISH_LOCK = threading.Lock()


class ContentValidationError(ValueError):
    """The submitted site content is not safe or structurally valid."""


class ContentConflictError(RuntimeError):
    """content.js changed after the editor loaded its snapshot."""

try:
    ctypes.windll.shcore.SetProcessDpiAwareness(2)
except Exception:
    pass


def _steam_path() -> Path | None:
    if os.name != "nt":
        return None
    try:
        import winreg
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, r"Software\Valve\Steam") as key:
            value = winreg.QueryValueEx(key, "SteamPath")[0]
            return Path(value) if value else None
    except Exception:
        return None


def wallpaper_engine_dir() -> Path | None:
    candidates: list[Path] = []
    env = os.environ.get("WALLPAPER_ENGINE_DIR")
    if env:
        candidates.append(Path(env))
    steam = _steam_path()
    if steam:
        candidates.append(steam / "steamapps" / "common" / "wallpaper_engine")
        vdf = steam / "steamapps" / "libraryfolders.vdf"
        try:
            text = vdf.read_text(encoding="utf-8", errors="replace")
            for match in re.finditer(r'"path"\s+"([^"]+)"', text):
                lib = Path(match.group(1).replace("\\\\", "\\"))
                candidates.append(lib / "steamapps" / "common" / "wallpaper_engine")
        except OSError:
            pass
    candidates.extend([
        Path(r"E:\steam\steamapps\common\wallpaper_engine"),
        Path(r"D:\SteamLibrary\steamapps\common\wallpaper_engine"),
        Path(r"C:\Program Files (x86)\Steam\steamapps\common\wallpaper_engine"),
    ])
    seen: set[str] = set()
    for candidate in candidates:
        key = str(candidate).lower()
        if key in seen:
            continue
        seen.add(key)
        if (candidate / "wallpaper64.exe").is_file():
            return candidate
    return None


def _active_project() -> dict | None:
    install = wallpaper_engine_dir()
    if not install:
        return None
    config_path = install / "config.json"
    try:
        config = json.loads(config_path.read_text(encoding="utf-8-sig"))
    except Exception:
        return None
    general = None
    for key, value in config.items():
        if isinstance(value, dict) and isinstance(value.get("general"), dict):
            general = value["general"]
            break
    if not general:
        return None
    selected = (general.get("wallpaperconfig") or {}).get("selectedwallpapers") or {}
    file_value = ""
    for monitor in selected.values():
        if isinstance(monitor, dict) and monitor.get("file"):
            file_value = str(monitor["file"])
            break
    if not file_value:
        return None
    selected_file = Path(file_value)
    project_dir = selected_file.parent
    project_json = project_dir / "project.json"
    project: dict = {}
    if project_json.is_file():
        try:
            project = json.loads(project_json.read_text(encoding="utf-8-sig"))
        except Exception:
            project = {}
    title = str(project.get("title") or "")
    if not title:
        for recent in general.get("wallpaperconfigrecent") or []:
            try:
                cf = (recent.get("config") or {}).get("selectedwallpapers") or {}
                first = next(iter(cf.values()), {})
                if str(first.get("file", "")).lower() == file_value.lower():
                    title = str(recent.get("title") or "")
                    break
            except Exception:
                pass
    return {
        "install": install,
        "project_dir": project_dir,
        "project_json": project_json if project_json.is_file() else None,
        "file": str(selected_file),
        "title": title or "Wallpaper Engine 当前壁纸",
        "type": str(project.get("type") or "unknown"),
    }


def _meta() -> dict:
    try:
        return json.loads(WE_INFO_PATH.read_text(encoding="utf-8"))
    except Exception:
        return {}


def _write_meta(info: dict, **extra) -> dict:
    data = {"title": info["title"], "type": info["type"], **extra}
    WE_INFO_PATH.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    return data


def we_info() -> dict:
    current = _active_project()
    if not current:
        return {"available": False, "captured": None}
    saved = _meta()
    captured = None
    if WE_LOOP_PATH.is_file() and saved:
        captured = {
            "url": "/cache/wallpaper-engine-loop.webp",
            "title": saved.get("title", ""),
            "type": saved.get("type", ""),
            "capturedAt": saved.get("capturedAt", ""),
            "width": saved.get("width", 0),
            "height": saved.get("height", 0),
            "isStale": saved.get("title") != current["title"],
        }
    return {"available": True, "title": current["title"], "type": current["type"], "captured": captured}


def _parse_content_text(text: str) -> tuple[dict, str]:
    match = re.search(r"window\.SITE_CONTENT\s*=\s*", text)
    if not match:
        raise ContentValidationError("content.js 中没有找到 window.SITE_CONTENT。")
    start = text.find("{", match.end())
    end = text.rfind("}")
    if start < 0 or end < start:
        raise ContentValidationError("content.js 的对象格式不完整。")
    try:
        content = json.loads(text[start:end + 1])
    except json.JSONDecodeError as exc:
        raise ContentValidationError(f"content.js 不是有效的配置对象：{exc}") from exc
    if not isinstance(content, dict):
        raise ContentValidationError("content.js 的配置必须是对象。")
    return content, text[:match.start()]


def load_site_content() -> tuple[dict, str]:
    """Read the editable source file and return its parsed content + revision."""
    raw = CONTENT_PATH.read_bytes()
    try:
        text = raw.decode("utf-8-sig")
    except UnicodeDecodeError as exc:
        raise ContentValidationError("content.js 不是 UTF-8 文件。") from exc
    content, _ = _parse_content_text(text)
    return content, hashlib.sha256(raw).hexdigest()


def get_site_content() -> tuple[dict, str]:
    with CONTENT_LOCK:
        return load_site_content()


def _content_text(value, label: str, max_len: int, required: bool = False) -> str:
    if not isinstance(value, str):
        raise ContentValidationError(f"{label}必须是文字。")
    value = value.strip()
    if required and not value:
        raise ContentValidationError(f"{label}不能为空。")
    if len(value) > max_len:
        raise ContentValidationError(f"{label}最多 {max_len} 个字。")
    if any(ord(ch) < 32 and ch not in "\n\t" for ch in value):
        raise ContentValidationError(f"{label}含有不支持的字符。")
    return value


def _content_text_list(value, label: str, max_items: int, max_len: int) -> list[str]:
    if not isinstance(value, list):
        raise ContentValidationError(f"{label}必须是列表。")
    if len(value) > max_items:
        raise ContentValidationError(f"{label}最多 {max_items} 项。")
    result: list[str] = []
    for index, raw in enumerate(value, start=1):
        item = _content_text(raw, f"{label}第 {index} 项", max_len, required=True)
        if item not in result:
            result.append(item)
    return result


def _patch_text_fields(target: dict, source: dict, specs: list[tuple[str, str, int, bool]], prefix: str = ""):
    for key, label, max_len, required in specs:
        if key in source:
            target[key] = _content_text(source[key], f"{prefix}{label}", max_len, required)


def _merge_section(existing_section: dict, candidate_section, section_id: str) -> dict:
    if not isinstance(candidate_section, dict):
        raise ContentValidationError(f"页面「{section_id}」的配置格式不正确。")
    merged = copy.deepcopy(existing_section)
    section_name = str(existing_section.get("title") or section_id)
    prefix = f"{section_name}："
    _patch_text_fields(merged, candidate_section, [
        ("eyebrow", "小标题", 40, False),
        ("title", "页面标题", 24, True),
        ("subtitle", "页面说明", 120, False),
    ], prefix)
    if "tabs" in candidate_section:
        merged["tabs"] = _content_text_list(candidate_section["tabs"], prefix + "分类标签", 30, 24)
    if "cards" not in candidate_section:
        return merged
    raw_cards = candidate_section["cards"]
    if not isinstance(raw_cards, list):
        raise ContentValidationError(prefix + "卡片必须是列表。")
    if len(raw_cards) > 100:
        raise ContentValidationError(prefix + "卡片最多 100 张。")
    uses_category = section_id not in ("oc", "commissions")
    cards: list[dict] = []
    for index, raw in enumerate(raw_cards, start=1):
        if not isinstance(raw, dict):
            raise ContentValidationError(f"{prefix}第 {index} 张卡片格式不正确。")
        label = f"{prefix}第 {index} 张卡片："
        card: dict = {}
        if uses_category:
            card["category"] = _content_text(raw.get("category", ""), label + "分类", 24, required=True)
        card["title"] = _content_text(raw.get("title", ""), label + "标题", 50, required=True)
        card["desc"] = _content_text(raw.get("desc", ""), label + "简介", 300, required=False)
        card["meta"] = _content_text(raw.get("meta", ""), label + "补充信息", 60, required=False)
        card["tags"] = _content_text_list(raw.get("tags", []), label + "标签", 16, 20)
        card["status"] = _content_text(raw.get("status", ""), label + "状态", 16, required=False)
        accent = raw.get("accent", "mint")
        if not isinstance(accent, str) or accent not in CONTENT_ACCENTS:
            raise ContentValidationError(label + "配色不在可选范围内。")
        card["accent"] = accent
        href = _content_text(raw.get("href", ""), label + "链接", 500, required=False)
        if href and not re.match(r"^(?:https?://|mailto:|#|/|\./|\.\./)", href, re.I):
            raise ContentValidationError(label + "链接只支持 http(s)、mailto、站内相对路径或留空。")
        card["href"] = href
        cards.append(card)
    merged["cards"] = cards
    return merged


def merge_site_content(existing: dict, candidate) -> dict:
    """Apply only editor-owned copy/card fields onto the current source file."""
    if not isinstance(candidate, dict):
        raise ContentValidationError("提交的内容数据格式不正确。")
    merged = copy.deepcopy(existing)

    if "meta" in candidate:
        if not isinstance(candidate["meta"], dict):
            raise ContentValidationError("浏览器信息格式不正确。")
        _patch_text_fields(merged["meta"], candidate["meta"], [
            ("title", "浏览器标题", 100, True),
            ("description", "站点描述", 240, False),
        ])

    if "site" in candidate:
        if not isinstance(candidate["site"], dict):
            raise ContentValidationError("站点资料格式不正确。")
        _patch_text_fields(merged["site"], candidate["site"], [
            ("name", "站名", 20, True),
            ("latin", "英文名", 40, False),
            ("handle", "账号名", 30, False),
            ("bio", "首页简介", 100, False),
            ("intro", "站点介绍", 160, False),
            ("status", "站点状态", 24, False),
            ("homeBadge", "左上角标签", 12, False),
            ("homeNumber", "左上角编号", 6, False),
            ("counter", "右上角计数", 8, False),
        ])

    if "hero" in candidate:
        if not isinstance(candidate["hero"], dict):
            raise ContentValidationError("首页入口配置格式不正确。")
        specs = [
            ("kicker", "英文眉题", 36, False),
            ("title", "入口标题", 18, True),
            ("hint", "入口说明", 48, False),
        ]
        for key, label in (("primary", "左上主入口"), ("secondary", "左下主入口")):
            if key in candidate["hero"]:
                if not isinstance(candidate["hero"][key], dict):
                    raise ContentValidationError(label + "格式不正确。")
                _patch_text_fields(merged["hero"][key], candidate["hero"][key], specs, label + "：")

    if "promos" in candidate:
        raw_promos = candidate["promos"]
        existing_promos = merged.get("promos", [])
        if not isinstance(raw_promos, list) or len(raw_promos) != len(existing_promos):
            raise ContentValidationError("首页横幅数量不能被修改。")
        for index, (old_promo, raw_promo) in enumerate(zip(existing_promos, raw_promos)):
            if not isinstance(raw_promo, dict):
                raise ContentValidationError(f"第 {index + 1} 个横幅格式不正确。")
            layout = old_promo.get("layout")
            if layout == "gacha":
                _patch_text_fields(old_promo, raw_promo, [
                    ("title", "抽卡标题", 12, True),
                    ("text", "抽卡辅助说明", 100, False),
                    ("ribbon", "抽卡丝带", 32, False),
                    ("artLabel", "抽卡图角标", 24, False),
                    ("placeholderText", "点击提示", 100, False),
                ], "抽卡：")
            else:
                _patch_text_fields(old_promo, raw_promo, [
                    ("eyebrow", "英文眉题", 40, False),
                    ("title", "约稿横幅标题", 20, True),
                    ("text", "约稿横幅说明", 80, False),
                    ("badge", "约稿横幅角标", 24, False),
                ], "约稿横幅：")

    if "stamina" in candidate:
        raw_stamina = candidate["stamina"]
        if not isinstance(raw_stamina, dict):
            raise ContentValidationError("体力条格式不正确。")
        _patch_text_fields(merged["stamina"], raw_stamina, [
            ("label", "体力标签", 20, True),
            ("value", "体力数值文字", 24, True),
        ], "抽卡体力条：")
        if "percent" in raw_stamina:
            raw_percent = raw_stamina["percent"]
            if isinstance(raw_percent, bool) or not isinstance(raw_percent, (int, float)):
                raise ContentValidationError("体力百分比必须是数字。")
            percent = round(raw_percent)
            if percent < 0 or percent > 100:
                raise ContentValidationError("体力百分比必须在 0 到 100 之间。")
            merged["stamina"]["percent"] = percent

    for key, label in (("shortcuts", "宫格按钮"), ("quickPanel", "快捷面板按钮")):
        if key not in candidate:
            continue
        raw_items = candidate[key]
        old_items = merged.get(key, [])
        if not isinstance(raw_items, list) or len(raw_items) != len(old_items):
            raise ContentValidationError(label + "数量不能被修改。")
        for index, (old_item, raw_item) in enumerate(zip(old_items, raw_items), start=1):
            if not isinstance(raw_item, dict):
                raise ContentValidationError(f"{label}第 {index} 项格式不正确。")
            _patch_text_fields(old_item, raw_item, [("label", "文字", 16, True)], f"{label} {index}：")

    if "sections" in candidate:
        raw_sections = candidate["sections"]
        if not isinstance(raw_sections, dict):
            raise ContentValidationError("页面配置格式不正确。")
        for section_id, old_section in merged.get("sections", {}).items():
            if section_id in raw_sections:
                merged["sections"][section_id] = _merge_section(old_section, raw_sections[section_id], section_id)

    return merged


def _backup_content(raw: bytes):
    CONTENT_BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S-%f")
    backup = CONTENT_BACKUP_DIR / f"content-{stamp}.js"
    backup.write_bytes(raw)
    backups = sorted(CONTENT_BACKUP_DIR.glob("content-*.js"), key=lambda path: path.name, reverse=True)
    for old in backups[CONTENT_BACKUP_LIMIT:]:
        try:
            old.unlink()
        except OSError:
            pass


def save_site_content(candidate, expected_revision: str) -> tuple[dict, str]:
    """Validate, back up, atomically replace, and return the new canonical content."""
    if not isinstance(expected_revision, str) or not expected_revision:
        raise ContentConflictError("缺少内容版本，请重新打开编辑器。")
    with CONTENT_LOCK:
        raw = CONTENT_PATH.read_bytes()
        revision = hashlib.sha256(raw).hexdigest()
        if expected_revision != revision:
            raise ContentConflictError("content.js 已被其它页面或手动修改，请点「还原更改」重新载入最新内容后再编辑。")
        try:
            existing, prefix = _parse_content_text(raw.decode("utf-8-sig"))
        except UnicodeDecodeError as exc:
            raise ContentValidationError("content.js 不是 UTF-8 文件。") from exc
        merged = merge_site_content(existing, candidate)
        if prefix and not prefix.endswith("\n"):
            prefix += "\n"
        serialized = (
            prefix
            + "window.SITE_CONTENT = "
            + json.dumps(merged, ensure_ascii=False, indent=2)
            + ";\n"
        ).encode("utf-8")
        _backup_content(raw)
        temp_path = CONTENT_PATH.with_name(f".{CONTENT_PATH.name}.{uuid.uuid4().hex}.tmp")
        try:
            temp_path.write_bytes(serialized)
            os.replace(temp_path, CONTENT_PATH)
        finally:
            try:
                temp_path.unlink()
            except FileNotFoundError:
                pass
    return merged, hashlib.sha256(serialized).hexdigest()


def _enum_window_for_title(title: str):
    user32 = ctypes.windll.user32
    callback_type = ctypes.WINFUNCTYPE(ctypes.c_bool, wt.HWND, wt.LPARAM)
    found: list[int] = []

    def callback(hwnd, _):
        buf = ctypes.create_unicode_buffer(512)
        user32.GetWindowTextW(hwnd, buf, 512)
        if buf.value == title:
            found.append(int(hwnd))
            return False
        return True

    user32.EnumWindows(callback_type(callback), 0)
    return found[0] if found else None


class _BitmapInfoHeader(ctypes.Structure):
    _fields_ = [
        ("biSize", wt.DWORD), ("biWidth", wt.LONG), ("biHeight", wt.LONG),
        ("biPlanes", wt.WORD), ("biBitCount", wt.WORD), ("biCompression", wt.DWORD),
        ("biSizeImage", wt.DWORD), ("biXPelsPerMeter", wt.LONG),
        ("biYPelsPerMeter", wt.LONG), ("biClrUsed", wt.DWORD), ("biClrImportant", wt.DWORD),
    ]


def capture_we_loop(frames: int = 16, interval: float = 0.16) -> dict:
    """Capture the active Wallpaper Engine scene in a temporary popup window.

    Uses Wallpaper Engine's official popup command and reads pixels with
    PrintWindow so the popup does not need to stay in front of other windows.
    """
    if not CAPTURE_LOCK.acquire(blocking=False):
        raise RuntimeError("上一次抓取还在进行，请稍等。")
    user32 = ctypes.windll.user32
    gdi32 = ctypes.windll.gdi32
    title = TITLE_PREFIX
    hwnd = None
    popup_started = False
    try:
        from PIL import Image

        info = _active_project()
        if not info or not info.get("project_json"):
            raise RuntimeError("找不到 Wallpaper Engine 当前壁纸工程。")
        exe = str(info["install"] / "wallpaper64.exe")
        project_json = str(info["project_json"])

        # Clean up a leftover popup from an interrupted previous run.
        subprocess.run([exe, "-control", "closeWallpaper", "-location", title], capture_output=True, timeout=12)
        screen_width = user32.GetSystemMetrics(0)
        screen_height = user32.GetSystemMetrics(1)
        if screen_width < 640 or screen_height < 360:
            screen_width, screen_height = 1920, 1080
        subprocess.run([
            exe, "-control", "openWallpaper", "-file", project_json, "-playInWindow", title,
            "-width", str(screen_width), "-height", str(screen_height),
            "-borderless", "-x", "0", "-y", "0",
        ], capture_output=True, timeout=20)
        popup_started = True
        for _ in range(100):
            hwnd = _enum_window_for_title(title)
            if hwnd:
                break
            time.sleep(0.15)
        if not hwnd:
            raise RuntimeError("Wallpaper Engine 没能在临时窗口里打开当前壁纸。")
        time.sleep(5.0)

        rect = wt.RECT()
        user32.GetWindowRect(hwnd, ctypes.byref(rect))
        width = rect.right - rect.left
        height = rect.bottom - rect.top
        if width < 80 or height < 80:
            raise RuntimeError("临时窗口尺寸异常。")
        hdc = user32.GetWindowDC(hwnd)
        memdc = gdi32.CreateCompatibleDC(hdc)
        bitmap = gdi32.CreateCompatibleBitmap(hdc, width, height)
        old = gdi32.SelectObject(memdc, bitmap)
        header = _BitmapInfoHeader()
        header.biSize = ctypes.sizeof(_BitmapInfoHeader)
        header.biWidth = width
        header.biHeight = -height
        header.biPlanes = 1
        header.biBitCount = 32
        buffer = ctypes.create_string_buffer(width * height * 4)
        images = []
        try:
            for _ in range(frames):
                if not user32.PrintWindow(hwnd, memdc, 2):
                    raise RuntimeError("PrintWindow 抓取失败。")
                if not gdi32.GetDIBits(memdc, bitmap, 0, height, buffer, ctypes.byref(header), 0):
                    raise RuntimeError("GetDIBits 抓取失败。")
                images.append(Image.frombuffer("RGB", (width, height), buffer, "raw", "BGRX", 0, 1).copy())
                time.sleep(interval)
        finally:
            gdi32.SelectObject(memdc, old)
            gdi32.DeleteObject(bitmap)
            gdi32.DeleteDC(memdc)
            user32.ReleaseDC(hwnd, hdc)

        temp_path = WE_LOOP_PATH.with_suffix(".tmp.webp")
        images[0].save(
            temp_path, "WEBP", save_all=True, append_images=images[1:],
            duration=int(interval * 1000), loop=0, quality=68, method=4,
        )
        os.replace(temp_path, WE_LOOP_PATH)
        return _write_meta(
            info, frames=frames, durationMs=int(interval * 1000), width=width, height=height,
            capturedAt=datetime.now().isoformat(timespec="seconds"),
        )
    finally:
        if popup_started:
            try:
                subprocess.run([str((wallpaper_engine_dir() or Path("")) / "wallpaper64.exe"), "-control", "closeWallpaper", "-location", title], capture_output=True, timeout=20)
            except Exception:
                pass
        CAPTURE_LOCK.release()


class PublishValidationError(ValueError):
    """The guest-site publish payload is invalid."""


def _publish_cleanup(max_age=PUBLISH_SESSION_MAX_AGE):
    now = time.time()
    if not PUBLISH_SESSION_DIR.exists():
        return
    for path in PUBLISH_SESSION_DIR.iterdir():
        try:
            if path.is_dir() and now - path.stat().st_mtime > max_age:
                shutil.rmtree(path, ignore_errors=True)
            elif path.is_file() and now - path.stat().st_mtime > max_age:
                path.unlink(missing_ok=True)
        except OSError:
            pass


def _publish_media_key_allowed(key: str) -> bool:
    return key in {"custom-wallpaper", "commission-art"} or key.startswith(("theme:", "novel:", "commission:", "gallery:", "oc:", "music:"))


def publish_start(payload: dict) -> dict:
    if not isinstance(payload, dict):
        raise PublishValidationError("发布资料格式不正确。")
    local_data = payload.get("localData")
    raw_assets = payload.get("assets")
    if not isinstance(local_data, dict) or not isinstance(raw_assets, list):
        raise PublishValidationError("发布资料缺少本地数据或文件清单。")
    if len(raw_assets) > PUBLISH_MAX_ASSETS:
        raise PublishValidationError("上传的文件数量过多。")
    clean_local = {}
    for key, value in local_data.items():
        if key not in PUBLISH_LOCAL_KEYS:
            continue
        if not isinstance(value, str):
            raise PublishValidationError("本地资料格式不正确。")
        clean_local[key] = value
    if len(json.dumps(clean_local, ensure_ascii=False).encode("utf-8")) > PUBLISH_META_MAX_BYTES:
        raise PublishValidationError("本地资料过大。")
    assets = []
    total_size = 0
    for item in raw_assets:
        if not isinstance(item, dict):
            raise PublishValidationError("文件清单格式不正确。")
        key = item.get("key")
        if not isinstance(key, str) or len(key) > 300 or not _publish_media_key_allowed(key):
            raise PublishValidationError("包含了不允许发布的本地文件。")
        size = item.get("size")
        if isinstance(size, bool) or not isinstance(size, int) or size < 0 or size > PUBLISH_ASSET_MAX_BYTES:
            raise PublishValidationError("文件大小超出发布限制。")
        total_size += size
        if total_size > PUBLISH_TOTAL_MAX_BYTES:
            raise PublishValidationError("发布包总大小超出限制。")
        meta = item.get("meta") if isinstance(item.get("meta"), dict) else {}
        clean_meta = {name: str(meta[name])[:500] for name in ("name", "type", "kind") if name in meta}
        assets.append({
            "key": key,
            "name": str(item.get("name") or clean_meta.get("name") or "file")[:255],
            "type": str(item.get("type") or clean_meta.get("type") or "application/octet-stream")[:120],
            "size": size,
            "meta": clean_meta,
        })
    _publish_cleanup()
    session_id = uuid.uuid4().hex
    session_dir = PUBLISH_SESSION_DIR / session_id
    (session_dir / "assets").mkdir(parents=True, exist_ok=False)
    PUBLISH_SESSIONS[session_id] = {
        "dir": session_dir, "localData": clean_local, "assets": assets, "uploaded": set(),
        "created": time.time(), "building": False,
    }
    return {"ok": True, "id": session_id, "assetCount": len(assets), "totalBytes": total_size}


def _publish_summary(local_data: dict, assets: list) -> dict:
    def list_count(key: str) -> int:
        try:
            value = json.loads(local_data.get(key) or "[]")
            return len(value) if isinstance(value, list) else 0
        except Exception:
            return 0
    return {
        "ocProfiles": list_count("personal-site-ocs-v1"),
        "commissionItems": list_count("personal-site-commissions-v1"),
        "uploadedMusic": list_count("personal-site-music-v1"),
        "mediaFiles": len(assets),
        "totalBytes": sum(int(asset["size"]) for asset in assets),
    }


def _publish_write_guest(session_id: str, session: dict) -> dict:
    PUBLISH_ROOT.mkdir(exist_ok=True)
    build_dir = PUBLISH_ROOT / f".guest-{session_id}"
    zip_path = PUBLISH_ROOT / f".guest-{session_id}.zip"
    if build_dir.exists():
        shutil.rmtree(build_dir)
    build_dir.mkdir(parents=True)
    for name in ("index.html", "style.css", "app.js", "content.js", "favicon.ico", "share-bootstrap.js", "share-guest.css"):
        source = ROOT / name
        if not source.is_file():
            raise RuntimeError(f"缺少发布模板文件：{name}")
        shutil.copy2(source, build_dir / name)
    shutil.copytree(ROOT / "assets", build_dir / "assets")
    try:
        home = json.loads(session["localData"].get("personal-site-home-v1") or "{}")
    except Exception:
        home = {}
    if home.get("wallpaper") == "wallpaper-engine" and WE_LOOP_PATH.is_file():
        (build_dir / "cache").mkdir(exist_ok=True)
        shutil.copy2(WE_LOOP_PATH, build_dir / "cache" / "wallpaper-engine-loop.webp")
    seed_data = build_dir / "seed-data"
    seed_data.mkdir()
    version = uuid.uuid4().hex[:16]
    manifest = []
    for index, asset in enumerate(session["assets"]):
        source = session["dir"] / "assets" / f"{index:04d}.bin"
        target_name = f"{index:04d}.bin"
        shutil.copyfile(source, seed_data / target_name)
        manifest.append({
            "key": asset["key"], "name": asset["name"], "type": asset["type"], "size": asset["size"],
            "meta": asset["meta"], "path": f"seed-data/{target_name}",
        })
    seed = {
        "version": version,
        "generatedAt": time.strftime("%Y-%m-%d %H:%M:%S"),
        "localData": session["localData"],
        "assets": manifest,
    }
    seed_js = "window.__SITE_SHARE_READ_ONLY__ = true;\nwindow.__SITE_SHARE_SEED__ = " + json.dumps(seed, ensure_ascii=False).replace("</", "<\\/") + ";\n"
    (build_dir / "share-seed.js").write_text(seed_js, encoding="utf-8", newline="\n")
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    marker = '  <link rel="stylesheet" href="style.css">'
    if marker not in html:
        raise RuntimeError("index.html 缺少样式引用，无法生成游客站。")
    html = html.replace(marker, '  <meta name="robots" content="noindex,nofollow,noarchive">\n' + marker + '\n  <link rel="stylesheet" href="share-guest.css">', 1)
    scripts = '  <script src="content.js"></script>\n  <script src="app.js"></script>'
    if scripts not in html:
        raise RuntimeError("index.html 缺少脚本引用，无法生成游客站。")
    html = html.replace(scripts, '  <script src="content.js"></script>\n  <script src="share-seed.js"></script>\n  <script src="share-bootstrap.js"></script>', 1)
    (build_dir / "index.html").write_text(html, encoding="utf-8", newline="\n")
    (build_dir / "robots.txt").write_text("User-agent: *\nDisallow: /\n", encoding="utf-8", newline="\n")
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6, allowZip64=True) as archive:
        for path in sorted(build_dir.rglob("*")):
            if path.is_file():
                archive.write(path, path.relative_to(build_dir).as_posix())
    if PUBLISH_GUEST_DIR.exists():
        shutil.rmtree(PUBLISH_GUEST_DIR)
    os.replace(build_dir, PUBLISH_GUEST_DIR)
    os.replace(zip_path, PUBLISH_GUEST_ZIP)
    summary = _publish_summary(session["localData"], session["assets"])
    return {
        "ok": True, "version": version, "generatedAt": seed["generatedAt"], "summary": summary,
        "siteDir": str(PUBLISH_GUEST_DIR), "zipPath": str(PUBLISH_GUEST_ZIP),
        "zipBytes": PUBLISH_GUEST_ZIP.stat().st_size,
    }


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def _send_bytes(self, status: int, content_type: str, data: bytes):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(data)

    def _json(self, status: int, data: dict):
        self._send_bytes(status, "application/json; charset=utf-8", json.dumps(data, ensure_ascii=False).encode("utf-8"))

    def _local_origin(self) -> bool:
        origin = self.headers.get("Origin")
        if not origin:
            return True
        return urlsplit(origin).hostname in ("127.0.0.1", "localhost")

    def _same_origin(self) -> bool:
        origin = self.headers.get("Origin")
        if not origin:
            return True
        try:
            parsed = urlsplit(origin)
            host = (self.headers.get("Host") or "").strip().lower()
            return (
                parsed.scheme in ("http", "https")
                and parsed.hostname in ("127.0.0.1", "localhost")
                and parsed.netloc.lower() == host
            )
        except Exception:
            return False

    def _read_json_body(self, limit: int):
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError as exc:
            raise ContentValidationError("请求长度不正确。") from exc
        if length <= 0 or length > limit:
            raise ContentValidationError("提交内容为空或过大。")
        raw = self.rfile.read(length)
        try:
            return json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            raise ContentValidationError("提交的内容不是有效的 JSON。") from exc

    def do_GET(self):
        route = urlsplit(self.path).path
        if route == "/api/content":
            try:
                content, revision = get_site_content()
                self._json(200, {"ok": True, "revision": revision, "content": content})
            except Exception as exc:
                self._json(500, {"ok": False, "error": f"读取 content.js 失败：{exc}"})
            return
        if route == "/api/wallpaper-engine/info":
            try:
                self._json(200, we_info())
            except Exception as exc:
                self._json(500, {"available": False, "error": str(exc)})
            return
        if route == "/api/health":
            self._json(200, {"ok": True, "wallpaperEngine": bool(wallpaper_engine_dir()), "contentEditor": True})
            return
        return super().do_GET()

    def do_POST(self):
        route = urlsplit(self.path).path
        if route == "/api/publish/start":
            if not self._same_origin():
                self._json(403, {"ok": False, "error": "只允许本地管理页面生成游客站。"})
                return
            try:
                payload = self._read_json_body(PUBLISH_META_MAX_BYTES)
                self._json(200, publish_start(payload))
            except PublishValidationError as exc:
                self._json(400, {"ok": False, "error": str(exc)})
            except Exception as exc:
                self._json(500, {"ok": False, "error": f"准备发布失败：{exc}"})
            return
        if route == "/api/publish/asset":
            if not self._same_origin():
                self._json(403, {"ok": False, "error": "只允许本地管理页面生成游客站。"})
                return
            try:
                params = parse_qs(urlsplit(self.path).query)
                session_id = (params.get("id") or [""])[0]
                index_text = (params.get("index") or [""])[0]
                session = PUBLISH_SESSIONS.get(session_id)
                if not session:
                    raise PublishValidationError("发布会话不存在或已过期。")
                if session.get("building"):
                    raise PublishValidationError("发布会话正在打包。")
                if not index_text.isdigit() or int(index_text) >= len(session["assets"]):
                    raise PublishValidationError("文件索引不正确。")
                index = int(index_text)
                asset = session["assets"][index]
                try:
                    length = int(self.headers.get("Content-Length") or 0)
                except ValueError as exc:
                    raise PublishValidationError("文件长度不正确。") from exc
                if length != asset["size"] or length > PUBLISH_ASSET_MAX_BYTES:
                    raise PublishValidationError("文件长度与清单不一致。")
                path = session["dir"] / "assets" / f"{index:04d}.bin"
                remaining = length
                try:
                    with open(path, "wb") as output:
                        while remaining > 0:
                            chunk = self.rfile.read(min(65536, remaining))
                            if not chunk:
                                raise PublishValidationError("文件上传中断。")
                            output.write(chunk)
                            remaining -= len(chunk)
                except Exception:
                    path.unlink(missing_ok=True)
                    raise
                session["uploaded"].add(index)
                self._json(200, {"ok": True, "index": index})
            except PublishValidationError as exc:
                self._json(400, {"ok": False, "error": str(exc)})
            except Exception as exc:
                self._json(500, {"ok": False, "error": f"接收发布文件失败：{exc}"})
            return
        if route == "/api/publish/finish":
            if not self._same_origin():
                self._json(403, {"ok": False, "error": "只允许本地管理页面生成游客站。"})
                return
            try:
                payload = self._read_json_body(1024 * 1024)
                session_id = str(payload.get("id") or "") if isinstance(payload, dict) else ""
                session = PUBLISH_SESSIONS.get(session_id)
                if not session:
                    self._json(404, {"ok": False, "error": "发布会话不存在或已过期。"})
                    return
                if len(session["uploaded"]) != len(session["assets"]):
                    self._json(400, {"ok": False, "error": f"还有 {len(session['assets']) - len(session['uploaded'])} 个文件未上传。"})
                    return
                with PUBLISH_LOCK:
                    if session.get("building"):
                        self._json(409, {"ok": False, "error": "这个发布任务正在打包。"})
                        return
                    session["building"] = True
                    try:
                        result = _publish_write_guest(session_id, session)
                    except Exception as exc:
                        session["building"] = False
                        self._json(500, {"ok": False, "error": f"生成游客站失败：{exc}"})
                        return
                    PUBLISH_SESSIONS.pop(session_id, None)
                    shutil.rmtree(session["dir"], ignore_errors=True)
                self._json(200, result)
            except PublishValidationError as exc:
                self._json(400, {"ok": False, "error": str(exc)})
            except Exception as exc:
                self._json(500, {"ok": False, "error": f"完成发布失败：{exc}"})
            return
        if route == "/api/content":
            if not self._same_origin():
                self._json(403, {"ok": False, "error": "只允许从本地站点同源页面保存内容。"})
                return
            try:
                payload = self._read_json_body(CONTENT_MAX_BYTES)
                if not isinstance(payload, dict):
                    raise ContentValidationError("提交的内容数据格式不正确。")
                content, revision = save_site_content(payload.get("content"), payload.get("revision"))
                self._json(200, {"ok": True, "revision": revision, "content": content})
            except ContentConflictError as exc:
                self._json(409, {"ok": False, "code": "conflict", "error": str(exc)})
            except ContentValidationError as exc:
                self._json(400, {"ok": False, "code": "invalid", "error": str(exc)})
            except Exception as exc:
                self._json(500, {"ok": False, "error": f"保存 content.js 失败：{exc}"})
            return
        if route != "/api/wallpaper-engine/capture":
            self._json(404, {"ok": False, "error": "not found"})
            return
        if not self._local_origin():
            self._json(403, {"ok": False, "error": "local origin only"})
            return
        try:
            length = int(self.headers.get("Content-Length") or 0)
            if length:
                self.rfile.read(min(length, 4096))
            result = capture_we_loop()
            self._json(200, {"success": True, **result, "url": "/cache/wallpaper-engine-loop.webp"})
        except Exception as exc:
            self._json(500, {"success": False, "error": str(exc)})


def main():
    parser = argparse.ArgumentParser(description="PersonalSite local server")
    parser.add_argument("--port", type=int, default=7888)
    args = parser.parse_args()
    server = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    print(f"PersonalSite listening on http://127.0.0.1:{args.port}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
