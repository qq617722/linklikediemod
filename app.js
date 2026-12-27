(() => {
  "use strict";

  const C = window.SITE_CONTENT;
  if (!C) return;
  const READ_ONLY_SHARE = window.__SITE_SHARE_READ_ONLY__ === true;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const STORAGE_KEY = "personal-site-home-v1";

  const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    gear: svg('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.88 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.1 1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.88.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.88v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/>'),
    book: svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 7h7M8 11h5"/>'),
    layers: svg('<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>'),
    note: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>'),
    image: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>'),
    wrench: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.4-.6-.6-2.4 2.1-2.1Z"/>'),
    user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    link: svg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
    bell: svg('<path d="M18 8A6 6 0 0 0 6 8c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>'),
    grid4: svg('<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>'),
    sliders: svg('<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M1 14h6M9 8h6M17 16h6"/>'),
    edit: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/><path d="m15 5 4 4"/>'),
    speaker: svg('<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>'),
    home: svg('<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>'),
    star: svg('<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>'),
    gift: svg('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8s-1.5-5-4.5-5A2.5 2.5 0 0 0 7.5 8M12 8s1.5-5 4.5-5A2.5 2.5 0 0 1 16.5 8"/>'),
    cart: svg('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    heart: svg('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>'),
    arrowRight: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    folder: svg('<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>')
  };

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const icon = (name) => ICONS[name] || ICONS.star;
  // Home tiles use a richer, pastel-gradient line-art set in the spirit of the game menu icons.
  const QUICK_ART = {
    user: `<svg class="quick-art quick-art-oc" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="10" r="4.2" fill="#fff" fill-opacity=".72" stroke="url(#quickOcGrad)" stroke-width="2"/>
      <path d="M8.2 26c.5-4.8 3.3-7.7 7.8-7.7s7.3 2.9 7.8 7.7Z" fill="url(#quickOcGrad)" fill-opacity=".24" stroke="url(#quickOcGrad)" stroke-width="2"/>
      <circle cx="6.4" cy="13.2" r="2.3" fill="#fff" stroke="url(#quickOcGrad)" stroke-width="1.7"/>
      <circle cx="25.6" cy="13.2" r="2.3" fill="#fff" stroke="url(#quickOcGrad)" stroke-width="1.7"/>
      <path d="M5 21.6c.2-1.8 1.1-3 2.5-3.5M27 21.6c-.2-1.8-1.1-3-2.5-3.5" fill="none" stroke="url(#quickOcGrad)" stroke-width="2"/>
      <circle cx="16" cy="6.4" r="1" fill="#8ce4ff" stroke="none"/>
    </svg>`,
    note: `<svg class="quick-art quick-art-novel" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="6" y="3.2" width="21" height="25.6" rx="4.2" fill="#f2faff" stroke="url(#quickNovelGrad)" stroke-width="2"/>
      <path d="M11.2 4v24" fill="none" stroke="url(#quickNovelGrad)" stroke-width="1.8"/>
      <path d="M15.5 10h7.2M15.5 15h6M15.5 20h4.2" fill="none" stroke="url(#quickNovelGrad)" stroke-width="1.9"/>
      <path d="M6 9.5H3.3v3.7H6M6 17H3.3v3.7H6" fill="#dceffd" stroke="url(#quickNovelGrad)" stroke-width="1.4"/>
      <circle cx="13.2" cy="8" r="1" fill="#78cdf3" stroke="none"/><circle cx="13.2" cy="16" r="1" fill="#629be9" stroke="none"/><circle cx="13.2" cy="23" r="1" fill="#806fe2" stroke="none"/>
    </svg>`,
    star: `<svg class="quick-art quick-art-commission" viewBox="0 0 32 32" aria-hidden="true">
      <path d="m12.2 19.6-2.4 9 5.9-3 6.3 3-2.2-9.1" fill="#d6e5ff" stroke="url(#quickCommissionGrad)" stroke-width="1.9"/>
      <circle cx="16" cy="12.5" r="8" fill="#f2f7ff" stroke="url(#quickCommissionGrad)" stroke-width="2"/>
      <path d="m16 7.2 1.45 3.3 3.55.43-2.63 2.45.72 3.5L16 15.15l-3.09 1.73.72-3.5L11 10.93l3.55-.43Z" fill="url(#quickCommissionGrad)" fill-opacity=".72" stroke="url(#quickCommissionGrad)" stroke-width="1.1"/>
      <circle cx="11.2" cy="12.1" r=".9" fill="#fff" stroke="none"/>
    </svg>`,
    image: `<svg class="quick-art quick-art-gallery" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3.6" y="5.8" width="22" height="20.6" rx="4.4" fill="#f1fbff" stroke="url(#quickGalleryGrad)" stroke-width="2"/>
      <circle cx="10.4" cy="12" r="2.1" fill="#b8e6ff" stroke="url(#quickGalleryGrad)" stroke-width="1.3"/>
      <path d="m7 23 6.3-6.2 4.1 4 2.9-2.4 4.3 4.6" fill="none" stroke="url(#quickGalleryGrad)" stroke-width="2"/>
      <path d="m25 2.8 1.05 2.7 2.7 1.05-2.7 1.05L25 10.3l-1.05-2.7-2.7-1.05 2.7-1.05Z" fill="#d2d5ff" stroke="none"/>
    </svg>`,
    book: `<svg class="quick-art quick-art-journal" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="5" y="3.6" width="22" height="24.8" rx="4" fill="#f2f8ff" stroke="url(#quickJournalGrad)" stroke-width="2"/>
      <path d="M10.4 4v24" fill="none" stroke="url(#quickJournalGrad)" stroke-width="1.8"/>
      <path d="M14.5 11h7M14.5 16h5.8M14.5 21h4.5" fill="none" stroke="url(#quickJournalGrad)" stroke-width="1.9"/>
      <path d="M19 4v7l3-1.8 3 1.8V4" fill="#c0dcff" stroke="url(#quickJournalGrad)" stroke-width="1.2"/>
      <path d="M7.7 9.2h.1M7.7 15.6h.1M7.7 22h.1" fill="none" stroke="#829fe8" stroke-width="2.2"/>
    </svg>`,
    heart: `<svg class="quick-art quick-art-about" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 27.2S3.9 20 3.9 11.2C3.9 7.3 6.8 4.3 10.4 4.3c2.4 0 4.5 1.2 5.6 3.2 1.2-2 3.3-3.2 5.6-3.2 3.6 0 6.5 3 6.5 6.9C28.1 20 16 27.2 16 27.2Z" fill="url(#quickAboutGrad)" fill-opacity=".24" stroke="url(#quickAboutGrad)" stroke-width="2"/>
      <path d="M9.2 8.9c.9-1 2.1-1.5 3.6-1.3" fill="none" stroke="#fff" stroke-width="1.7"/>
      <path d="m22.4 4.8.75 1.9 1.95.75-1.95.75-.75 1.9-.75-1.9-1.95-.75 1.95-.75Z" fill="#d3d3ff" stroke="none"/>
    </svg>`,
    link: `<svg class="quick-art quick-art-links" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M13.6 18.5a5.8 5.8 0 0 0 8.2.1l3.1-3.1a5.85 5.85 0 0 0-8.3-8.3l-1.6 1.6" fill="none" stroke="url(#quickLinksGrad)" stroke-width="2.1"/>
      <path d="M18.4 13.5a5.8 5.8 0 0 0-8.2-.1l-3.1 3.1a5.85 5.85 0 0 0 8.3 8.3l1.6-1.6" fill="none" stroke="url(#quickLinksGrad)" stroke-width="2.1"/>
      <circle cx="25.8" cy="5.8" r="1.6" fill="#b9e4ff" stroke="none"/>
    </svg>`,
    grid4: `<svg class="quick-art quick-art-folder" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M3.4 10.2c0-2 1.6-3.6 3.6-3.6h6.1l2.5 2.7h9.4c2 0 3.6 1.6 3.6 3.6v11.7c0 2-1.6 3.6-3.6 3.6H7c-2 0-3.6-1.6-3.6-3.6Z" fill="url(#quickFolderGrad)" fill-opacity=".58" stroke="#fff" stroke-opacity=".94" stroke-width="1.8"/>
      <path d="M3.9 12.5c2.3-1.1 4.1-1.2 6.2-.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>
      <rect x="7.1" y="14" width="7.6" height="7.6" rx="2" fill="#f4faff" stroke="#fff" stroke-width="1.1"/>
      <rect x="17.1" y="14" width="7.6" height="7.6" rx="2" fill="#c8ecff" stroke="#fff" stroke-width="1.1"/>
      <circle cx="10.9" cy="17.8" r="1.5" fill="#77b9ed" stroke="none"/><path d="M18.9 19.8l2.1-2.4 2.3 2.4z" fill="#6e95e4" stroke="none"/>
      <rect x="7.1" y="23" width="7.6" height="3.9" rx="1.8" fill="#aedcff" stroke="#fff" stroke-width="1.1"/><rect x="17.1" y="23" width="7.6" height="3.9" rx="1.8" fill="#c9c7ff" stroke="#fff" stroke-width="1.1"/>
    </svg>`
  };
  const quickArt = (name) => QUICK_ART[name] || icon(name);
  // Native original-game icon glyphs for the seven content shortcuts (the More tile keeps its
  // own folder illustration). Japanese captions embedded in the source sprites are cropped away;
  // the site's existing Chinese label below each icon remains the accessible/visible label.
  const QUICK_GAME_ICONS = {
    user: "quick-user.png", note: "quick-note.png", star: "quick-star.png", image: "quick-image.png",
    book: "quick-book.png", heart: "quick-heart.png", link: "quick-link.png"
  };
  const quickIconMarkup = (name) => QUICK_GAME_ICONS[name]
    ? `<img class="quick-art quick-game-art" src="assets/game-ui/menu/${QUICK_GAME_ICONS[name]}" alt="" aria-hidden="true" draggable="false">`
    : quickArt(name);

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; } catch (e) { saved = {}; }
  let settings = Object.assign({}, C.defaults || {}, saved);
  if (typeof settings.showWallpaperGrain !== "boolean") settings.showWallpaperGrain = true;
  const wallpaperIsAllowed = (id) => C.wallpapers.some((w) => w.id === id) || id === "custom" || id === "wallpaper-engine";
  if (!wallpaperIsAllowed(settings.wallpaper)) settings.wallpaper = C.wallpapers[0].id;

  // Clock customizer modelled on the recorded game UI: six clock faces, ten color themes per face.
  // Each theme has a time color (primary) and a date color (secondary). The vertical and banner
  // faces use a gradient for the time / banner; their swatches show the game's diagonal two-tone fill.
  const CLOCK_STYLES = [
    {
      id: "outline", name: "双行描边",
      themes: [
        { name: "纯白", primary: "#ffffff", secondary: "#ffffff" },
        { name: "樱粉", primary: "#ffbbea", secondary: "#ffffff" },
        { name: "冰青", primary: "#75e0fe", secondary: "#ffffff" },
        { name: "奶油黄", primary: "#fce384", secondary: "#ffffff" },
        { name: "嫩芽绿", primary: "#b6f695", secondary: "#ffffff" },
        { name: "雾蓝", primary: "#81899f", secondary: "#ffffff" },
        { name: "桃红", primary: "#fa44a9", secondary: "#ffbbea" },
        { name: "宝石蓝", primary: "#4e76d6", secondary: "#77e0fe" },
        { name: "蜜橘", primary: "#ff9b0d", secondary: "#fbe286" },
        { name: "翡翠", primary: "#00b362", secondary: "#b3f894" }
      ]
    },
    {
      id: "vertical", name: "竖排流光",
      themes: [
        { name: "霜白", primary: "#ffffff", secondary: "#ffffff", gradient: "linear-gradient(90deg,#ffffff,#ffffff)" },
        { name: "青柠薄荷", primary: "#7be1bd", secondary: "#ffffff", gradient: "linear-gradient(90deg,#9be58b 0%,#68e1ca 100%)" },
        { name: "晴海", primary: "#5ea9f7", secondary: "#ffffff", gradient: "linear-gradient(90deg,#65c9ff 0%,#5a9cf7 100%)" },
        { name: "紫藤", primary: "#bf82fc", secondary: "#ffffff", gradient: "linear-gradient(90deg,#e58cff 0%,#b980fc 100%)" },
        { name: "珊瑚", primary: "#ff946c", secondary: "#ffffff", gradient: "linear-gradient(90deg,#ff788f 0%,#ffa066 100%)" },
        { name: "夜樱", primary: "#ff5b97", secondary: "#3f4a5e", gradient: "linear-gradient(90deg,#3f4a5e 0%,#41516a 22%,#ff5b97 100%)" },
        { name: "暗潮", primary: "#00d3a8", secondary: "#3f4a5e", gradient: "linear-gradient(90deg,#3f4a5e 0%,#40596a 22%,#00d3a8 100%)" },
        { name: "深海", primary: "#2e95f1", secondary: "#3f4a5e", gradient: "linear-gradient(90deg,#3f4a5e 0%,#405b78 22%,#2e95f1 100%)" },
        { name: "霓虹紫", primary: "#e77bf5", secondary: "#3f4a5e", gradient: "linear-gradient(90deg,#3f4a5e 0%,#5d5276 22%,#e77bf5 100%)" },
        { name: "熔橙", primary: "#ff8a3a", secondary: "#3f4a5e", gradient: "linear-gradient(90deg,#3f4a5e 0%,#5c5264 22%,#ff8a3a 100%)" }
      ]
    },
    {
      id: "condensed", name: "窄体潮字",
      themes: [
        { name: "纯白", primary: "#ffffff", secondary: "#ffffff" },
        { name: "冰川青", primary: "#00c5ec", secondary: "#9fbbc7" },
        { name: "薄荷绿", primary: "#39de88", secondary: "#a0bbc5" },
        { name: "莓果粉", primary: "#ff7bae", secondary: "#a0bbc5" },
        { name: "青柠", primary: "#d0f47a", secondary: "#a3b8c4" },
        { name: "可可", primary: "#4f3a41", secondary: "#4f3a41" },
        { name: "葡萄", primary: "#be52c1", secondary: "#4f3a41" },
        { name: "孔雀", primary: "#00a291", secondary: "#4f3940" },
        { name: "玫红", primary: "#c92969", secondary: "#4e3a40" },
        { name: "落日", primary: "#f46425", secondary: "#4f3a3f" }
      ]
    },
    {
      id: "banner", name: "极光横幅",
      themes: [
        { name: "青柠汽水", primary: "#65e0a3", secondary: "#ffffff", gradient: "linear-gradient(90deg,#84e784 0%,#55ddc9 100%)" },
        { name: "海盐晚霞", primary: "#9fc7e6", secondary: "#ffffff", gradient: "linear-gradient(90deg,#8fd7e6 0%,#9cc8e7 38%,#ada7e5 76%,#b1a8e3 100%)" },
        { name: "香芋葡萄", primary: "#d690fa", secondary: "#ffffff", gradient: "linear-gradient(90deg,#c98df6 0%,#e39bfb 55%,#f1b0ff 100%)" },
        { name: "蜜桃苏打", primary: "#ffa88e", secondary: "#ffffff", gradient: "linear-gradient(90deg,#ff8fa3 0%,#ffa58d 48%,#ffc17f 100%)" },
        { name: "晴空青柠", primary: "#86d5c5", secondary: "#ffffff", gradient: "linear-gradient(90deg,#c8e174 0%,#7bd8ba 48%,#62c4e3 100%)" },
        { name: "极光薄荷", primary: "#35b2a4", secondary: "#4f6270", gradient: "linear-gradient(90deg,#28b6a7 0%,#36a9a2 32%,#557c8b 68%,#4f6270 100%)" },
        { name: "暮色蔷薇", primary: "#be7aaa", secondary: "#4f6270", gradient: "linear-gradient(90deg,#a86191 0%,#bd7aa9 28%,#766b86 64%,#4f6270 100%)" },
        { name: "蓝调黄昏", primary: "#7497c8", secondary: "#4f6270", gradient: "linear-gradient(90deg,#5b86c4 0%,#789ac7 30%,#617d9b 68%,#4f6270 100%)" },
        { name: "琥珀森林", primary: "#c59451", secondary: "#4f6270", gradient: "linear-gradient(90deg,#b47b3c 0%,#c69c50 30%,#70857a 68%,#4f6270 100%)" },
        { name: "雾光钢蓝", primary: "#7e97aa", secondary: "#4f6270", gradient: "linear-gradient(90deg,#70899e 0%,#7c93a8 30%,#637a8b 68%,#4f6270 100%)" }
      ]
    },
    {
      id: "feather", name: "轻盈细线",
      themes: [
        { name: "纯白", primary: "#ffffff", secondary: "#ffffff" },
        { name: "浅空蓝", primary: "#85d5ea", secondary: "#aec8d5" },
        { name: "珊瑚粉", primary: "#fc9bac", secondary: "#aec8d6" },
        { name: "青柠", primary: "#bfe96d", secondary: "#afc8d4" },
        { name: "丁香紫", primary: "#cca8e5", secondary: "#afc7d6" },
        { name: "暮色灰", primary: "#6b717f", secondary: "#6b717f" },
        { name: "暗夜紫", primary: "#955bd2", secondary: "#85899c" },
        { name: "莓果红", primary: "#cb4479", secondary: "#7f8594" },
        { name: "深海蓝", primary: "#2580c9", secondary: "#7c8598" },
        { name: "陶土橙", primary: "#c25e44", secondary: "#808696" }
      ]
    },
    {
      id: "script", name: "手写斜笺",
      themes: [
        { name: "纯白", primary: "#ffffff", secondary: "#ffffff" },
        { name: "浅空蓝", primary: "#85d5ea", secondary: "#aec8d5" },
        { name: "珊瑚粉", primary: "#fc9bac", secondary: "#aec8d6" },
        { name: "青柠", primary: "#bfe96d", secondary: "#afc8d4" },
        { name: "丁香紫", primary: "#cca8e5", secondary: "#afc7d6" },
        { name: "暮色灰", primary: "#6b717f", secondary: "#6b717f" },
        { name: "暗夜紫", primary: "#955bd2", secondary: "#85899c" },
        { name: "莓果红", primary: "#cb4479", secondary: "#7f8594" },
        { name: "深海蓝", primary: "#2580c9", secondary: "#7c8598" },
        { name: "陶土橙", primary: "#c25e44", secondary: "#808696" }
      ]
    }
  ];
  const DEFAULT_CLOCK_STYLE = "outline";
  const DEFAULT_CLOCK_COLOR = 2;
  let clockDraft = null;
  let clockNow = null;
  let clockReturnFocus = null;
  function normalizeClockSettings() {
    if (!CLOCK_STYLES.some((style) => style.id === settings.clockStyle)) settings.clockStyle = DEFAULT_CLOCK_STYLE;
    const color = Number(settings.clockColor);
    settings.clockColor = Number.isInteger(color) && color >= 0 && color < 10 ? color : DEFAULT_CLOCK_COLOR;
  }
  normalizeClockSettings();

  const state = { section: null, tab: "", query: "", ready: false, menuOpen: false, loadingTimer: null, toastTimer: null, ocId: null, ocVariantId: null, ocListScrollTop: 0 };
  const EDITOR_ACCENTS = [
    ["mint", "薄荷绿"], ["lavender", "薰衣草"], ["aqua", "湖水蓝"],
    ["sunset", "暖橘"], ["sky", "晴空蓝"], ["rose", "玫瑰粉"],
  ];
  const EDITOR_SECTION_ORDER = ["commissions", "gallery", "notes", "about", "links"];
  const editorState = {
    status: "closed", base: null, draft: null, revision: "", activeTab: "site",
    sectionId: "notes", expandedCard: 0, saving: false, error: "", requestId: 0, conflict: false, addCardOnReady: false,
  };
  const OC_KEY = "personal-site-ocs-v1";
  const NOVELS_KEY = "personal-site-novels-v1";
  let novelProfiles = [];
  const novelStudioState = { open: false, reading: false, isNew: false, draft: null, original: "", pendingDelete: false, view: "chapters", chapterIndex: 0, sectionIndex: 0, pendingSectionDelete: false };
  let novelAssetUrls = new Map();
  let novelImageTarget = null;
  let novelHeroCropContext = null;
  let novelCarouselDrag = null;
  let novelCarouselDraggedAt = 0;
  const OC_IMAGE_MAX_BYTES = 120 * 1024 * 1024;
  const OC_CROP_DEFAULT_ZOOM = 100;
  const OC_ART_SCALE_MIN = 1;
  const OC_ART_SCALE_MAX = 400;
  // Match the 400% maximum zoom so any part of a large illustration can be panned into view.
  const OC_ART_POSITION_LIMIT = 400;
  const OC_ACCENT_COLORS = {
    mint: "#61c9ad", lavender: "#9b8ee3", aqua: "#62b8d7",
    sunset: "#e2a071", sky: "#72b5dd", rose: "#e495b4",
  };
  const OC_DEFAULT_DETAIL_LABELS = ["生日", "身高", "兴趣", "特长", "喜欢的食物", "喜欢的句子", "喜欢的科目", "喜欢的动物"];
  let ocProfiles = [];
  let ocImageUrls = new Map();
  let ocArtPlacement = null;
  let ocDetailLayoutObserver = null;
  let ocArtDrag = null;
  let publishGuestBusy = false;
  const publishGuestState = { busy: false, result: null, error: "" };
  window.__personalSitePublish = publishGuestState;
  const ocEditorState = {
    open: false, mode: "create", originalId: "", originalSlots: new Set(), draft: null,
    images: new Map(), activeTab: "basic", targetSlot: "", saving: false, dirty: true,
    error: "", pendingDelete: false,
  };
  let customWallpaper = null;
  let customWallpaperUrl = "";
  let wallpaperEngineUrl = "/cache/wallpaper-engine-loop.webp";
  let wallpaperEngineVersion = 0;
  let wallpaperEngineInfo = null;
  let wallpaperToken = 0;
  let commissionArt = null;
  let commissionArtUrl = "";
  let commissionArtToken = 0;
  const GACHA_LEFT_THEME_KEY = "theme:gacha:left";
  const GACHA_RIGHT_THEME_KEY = "theme:gacha:right";
  const OC_SHARED_BG_KEY = "oc:shared-background";
  let themeAssets = new Map();
  let themeAssetPickKey = "";
  let pendingAssetCrop = null;
  const CROP_MIN_ZOOM = 1;
  const CROP_MAX_ZOOM = 400;
  const CROP_DEFAULT_ZOOM = 120;
  const CROP_ROTATION_LIMIT = 180;
  let draftCrop = { zoom: CROP_DEFAULT_ZOOM, x: 50, y: 50, rotation: 0 };
  let draftWallpaperId = "";
  let cropDrag = null;
  let cropTransformDrag = null;
  let cropSourceSize = null;
  const sourceSizeCache = new Map();
  const COMMISSIONS_KEY = "personal-site-commissions-v1";
  const COMMISSION_VIEW_KEY = "personal-site-commission-view-v1";
  const COMMISSION_PAGE_SIZE_KEY = "personal-site-commission-page-size-v1";
  const COMMISSION_TAGS_KEY = "personal-site-commission-tags-v1";
  let commissionItems = [];
  let commissionDraft = [];
  let commissionCustomTags = [];
  let commissionTagCreatorOpen = false;
  let commissionView = "masonry";
  let commissionPage = 1;
  let commissionPageSize = 20;
  let commissionDetailId = null;
  let commissionTagFilter = "";
  let commissionFilterOpen = false;
  let commissionBatchMode = false;
  const commissionSelected = new Set();
  let commissionBatchDeleteArmed = false;
  let commissionDeletePending = false;
  let commissionPickApply = null;
  let commissionPickPage = 1;
  // Per-visit random order for unpinned items. Pinned items always stay in their fixed front block.
  let commissionShuffleOrder = [];
  const GALLERY_KEY = "personal-site-gallery-v1";
  const GALLERY_TAGS_KEY = "personal-site-gallery-tags-v1";
  const GALLERY_VIEW_KEY = "personal-site-gallery-view-v1";
  const GALLERY_PAGE_SIZE_KEY = "personal-site-gallery-page-size-v1";
  const GALLERY_CATEGORIES_KEY = "personal-site-gallery-categories-v1";
  const DEFAULT_GALLERY_CATEGORIES = ["儿童画", "推活"];
  const GALLERY_CATEGORY_MAX_NAME = 12;
  const GALLERY_CATEGORY_LIMIT = 20;
  function cleanGalleryCategoryName(value) {
    return String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
  }
  function readGalleryCategories() {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem(GALLERY_CATEGORIES_KEY) || "null"); } catch (e) {}
    if (!Array.isArray(stored)) stored = DEFAULT_GALLERY_CATEGORIES;
    const names = [];
    for (const raw of stored) {
      if (typeof raw !== "string") continue;
      const name = cleanGalleryCategoryName(raw);
      if (!name || name === "全部" || Array.from(name).length > GALLERY_CATEGORY_MAX_NAME) continue;
      if (names.some((item) => item.toLocaleLowerCase() === name.toLocaleLowerCase())) continue;
      names.push(name);
      if (names.length >= GALLERY_CATEGORY_LIMIT) break;
    }
    return names.length ? names : [...DEFAULT_GALLERY_CATEGORIES];
  }
  let galleryCategories = readGalleryCategories();
  let galleryCategoryEditing = "";
  let galleryCategoryDeleteArmed = "";
  let galleryCategoryError = "";
  let galleryCategoryReturnFocus = null;
  function persistGalleryCategories() {
    try { localStorage.setItem(GALLERY_CATEGORIES_KEY, JSON.stringify(galleryCategories)); } catch (e) {}
  }
  function galleryDefaultCategory() { return galleryCategories[0] || DEFAULT_GALLERY_CATEGORIES[0]; }
  function galleryCategoryCanonical(value) {
    const name = cleanGalleryCategoryName(value);
    const lower = name.toLocaleLowerCase();
    return galleryCategories.find((item) => item.toLocaleLowerCase() === lower) || galleryDefaultCategory();
  }
  let galleryItems = [];
  let galleryShuffleOrder = [];
  let galleryDraft = [];
  let galleryView = "masonry";
  let galleryPage = 1;
  let galleryPageSize = 20;
  let galleryTagFilter = "";
  let galleryFilterOpen = false;
  let galleryTagCreatorOpen = false;
  let galleryCustomTags = [];
  let galleryBatchMode = false;
  const gallerySelected = new Set();
  let galleryBatchDeleteArmed = false;
  let galleryDetailId = null;
  let galleryDeletePending = false;
  const MUSIC_KEY = "personal-site-music-v1";
  const MUSIC_STATE_KEY = "personal-site-music-state-v1";
  let musicTracks = [];
  let musicFilter = "all";
  let musicAutoplayArmed = false;
  let musicRenameId = "";
  let musicDeleteConfirmId = "";
  let musicState = { currentId: "", favorites: [], volume: 65, repeat: "one", repeatChosen: false, wantsPlay: false, autoSeason: true };
  try {
    const savedMusicState = JSON.parse(localStorage.getItem(MUSIC_STATE_KEY) || "{}") || {};
    musicState.currentId = String(savedMusicState.currentId || "");
    musicState.favorites = Array.isArray(savedMusicState.favorites) ? savedMusicState.favorites.map(String) : [];
    const savedVolume = Number(savedMusicState.volume);
    musicState.volume = Number.isFinite(savedVolume) ? Math.max(0, Math.min(100, savedVolume)) : 65;
    musicState.repeatChosen = savedMusicState.repeatChosen === true;
    musicState.repeat = savedMusicState.repeat === "all" && musicState.repeatChosen ? "all" : "one";
    musicState.wantsPlay = savedMusicState.wantsPlay === true;
    musicState.autoSeason = savedMusicState.autoSeason !== false;
  } catch (e) {}
  try {
    const savedView = localStorage.getItem(COMMISSION_VIEW_KEY);
    if (savedView === "masonry" || savedView === "pages") commissionView = savedView;
    else if (savedView === "gallery") commissionView = "pages";
    else if (savedView === "cards") commissionView = "masonry";
    const savedPageSize = Number(localStorage.getItem(COMMISSION_PAGE_SIZE_KEY));
    if ([12, 20, 40, 60].includes(savedPageSize)) commissionPageSize = savedPageSize;
    const savedTags = JSON.parse(localStorage.getItem(COMMISSION_TAGS_KEY) || "[]");
    if (Array.isArray(savedTags)) commissionCustomTags = [...new Set(savedTags.map((tag) => String(tag || "").trim().replace(/^#+/, "")).filter(Boolean))].slice(0, 100);
  } catch (e) {}
  try {
    const savedGalleryView = localStorage.getItem(GALLERY_VIEW_KEY);
    if (savedGalleryView === "masonry" || savedGalleryView === "pages") galleryView = savedGalleryView;
    const savedGalleryPageSize = Number(localStorage.getItem(GALLERY_PAGE_SIZE_KEY));
    if ([12, 20, 40, 60].includes(savedGalleryPageSize)) galleryPageSize = savedGalleryPageSize;
    const savedGalleryTags = JSON.parse(localStorage.getItem(GALLERY_TAGS_KEY) || "[]");
    if (Array.isArray(savedGalleryTags)) galleryCustomTags = [...new Set(savedGalleryTags.map((tag) => String(tag || "").trim().replace(/^#+/, "")).filter(Boolean))].slice(0, 100);
  } catch (e) {}
  if (!settings.wallpaperCrops || typeof settings.wallpaperCrops !== "object") settings.wallpaperCrops = {};

  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  function clockStyleIndex(id) {
    const index = CLOCK_STYLES.findIndex((style) => style.id === id);
    return index < 0 ? 0 : index;
  }

  function renderClockInto(element, styleIndex, colorIndex, data = clockNow) {
    if (!element || !data) return;
    const style = CLOCK_STYLES[styleIndex] || CLOCK_STYLES[0];
    const theme = style.themes[colorIndex] || style.themes[0];
    element.classList.add("clock-render");
    CLOCK_STYLES.forEach((item) => element.classList.remove(`clock-style-${item.id}`));
    element.classList.add(`clock-style-${style.id}`);
    element.style.setProperty("--clock-primary", theme.primary);
    element.style.setProperty("--clock-secondary", theme.secondary);
    element.style.setProperty("--clock-gradient", theme.gradient || `linear-gradient(90deg, ${theme.primary}, ${theme.primary})`);
    if (style.id === "outline") {
      element.innerHTML = `<span class="clock-stack"><span class="clock-stack-time"><span>${data.hh}</span><span>${data.mm}</span></span><span class="clock-caption">${data.date}</span></span>`;
    } else if (style.id === "vertical") {
      element.innerHTML = `<span class="clock-caption clock-vertical-date">${data.date}</span><span class="clock-vertical-time">${data.time}</span>`;
    } else if (style.id === "banner") {
      element.innerHTML = `<span class="clock-banner"><span class="clock-main">${data.time}</span><span class="clock-caption">${data.date}</span></span>`;
    } else {
      element.innerHTML = `<span class="clock-main">${data.time}</span><span class="clock-caption">${data.date}</span>`;
    }
  }

  function renderClockSurfaces(data = clockNow) {
    if (!data) return;
    const homeView = $("#heroClockView");
    if (homeView) renderClockInto(homeView, clockStyleIndex(settings.clockStyle), settings.clockColor, data);
    const hero = $("#heroClock");
    if (hero) {
      hero.dataset.clockStyle = CLOCK_STYLES[clockStyleIndex(settings.clockStyle)].id;
      hero.setAttribute("aria-label", `当前时间 ${data.time}，${data.date}。点击自定义时钟样式与颜色`);
    }
    if (clockDraft && !$("#clockLayer").classList.contains("hidden")) {
      renderClockInto($("#clockPreview"), clockDraft.styleIndex, clockDraft.colorIndex, data);
    }
  }

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    clockNow = {
      hh, mm, time: `${hh}:${mm}`,
      date: `${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")} ${days[now.getDay()]}`
    };
    $("#sysTime").textContent = clockNow.time;
    renderClockSurfaces(clockNow);
  }

  function fitPhone() {
    const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
    const root = document.documentElement;
    const phone = document.querySelector(".phone");
    if (viewportWidth > 480) {
      // Desktop keeps the same 920px height and widens the phone canvas itself to 480px.
      const scale = Math.min(1, (viewportHeight - 24) / 920, (viewportWidth - 24) / 480);
      const safeScale = Math.max(.5, scale);
      root.style.setProperty("--phone-width", "480px");
      root.style.setProperty("--phone-height", "920px");
      root.style.setProperty("--phone-scale", String(safeScale));
      root.style.setProperty("--phone-top", `${Math.max(0, (viewportHeight - 920 * safeScale) / 2)}px`);
      document.body.style.height = `${viewportHeight}px`;
      if (phone) phone.classList.remove("compact-canvas", "compact-tight");
      return;
    }
    const visibleHeight = window.visualViewport && window.visualViewport.height > 0
      ? window.visualViewport.height
      : viewportHeight;
    // Fit the complete original-proportion canvas above Safari/Chrome's bottom controls.
    const scale = Math.min(1.25, Math.max(.35, Math.min(viewportWidth / 424, visibleHeight / 920)));
    const designHeight = 920;
    const canvasHeight = designHeight * scale;
    root.style.setProperty("--phone-width", "424px");
    root.style.setProperty("--phone-height", `${designHeight}px`);
    root.style.setProperty("--phone-scale", String(scale));
    root.style.setProperty("--phone-top", `${Math.max(0, (visibleHeight - canvasHeight) / 2)}px`);
    document.body.style.height = `${visibleHeight}px`;
    if (phone) phone.classList.remove("compact-canvas", "compact-tight");
  }

  function openMediaDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("personal-site-media-v1", 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains("files")) request.result.createObjectStore("files");
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function mediaGet(key) {
    const db = await openMediaDB();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction("files", "readonly");
        const request = tx.objectStore("files").get(key);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error);
      });
    } finally { db.close(); }
  }

  function guestMedia(key) {
    if (!READ_ONLY_SHARE || !window.__SITE_SHARE_MEDIA__) return null;
    return window.__SITE_SHARE_MEDIA__[key] || null;
  }

  function presetWallpaperThemeKey(id) {
    return "theme:wallpaper:" + id;
  }

  function themeAssetKeys() {
    return [...C.wallpapers.map((wall) => presetWallpaperThemeKey(wall.id)), GACHA_LEFT_THEME_KEY, GACHA_RIGHT_THEME_KEY];
  }

  function themeAssetFor(key) {
    return themeAssets.get(key) || null;
  }

  async function restoreThemeAssets() {
    for (const asset of themeAssets.values()) {
      if (asset.owned && asset.url.startsWith("blob:")) { try { URL.revokeObjectURL(asset.url); } catch (e) {} }
    }
    themeAssets = new Map();
    for (const key of themeAssetKeys()) {
      const guest = guestMedia(key);
      if (guest) {
        themeAssets.set(key, { url: guest.url, name: guest.name || "已上传图片", owned: false, kind: guest.kind || (String(guest.type || "").startsWith("video/") ? "video" : "image"), type: guest.type || "" });
        continue;
      }
      try {
        const record = await mediaGet(key);
        if (record && record.blob) {
          themeAssets.set(key, { url: URL.createObjectURL(record.blob), name: record.name || "已上传图片", owned: true, kind: record.kind || (String(record.type || "").startsWith("video/") ? "video" : "image"), type: record.type || "" });
        }
      } catch (e) {}
    }
  }

  function applyGachaTheme() {
    const left = document.querySelector(".gacha-left-art");
    if (left) {
      const asset = themeAssetFor(GACHA_LEFT_THEME_KEY);
      left.style.backgroundImage = asset ? `url("${asset.url}")` : "";
      left.style.backgroundSize = asset ? "cover" : "";
      left.style.backgroundPosition = asset ? "center" : "";
      left.classList.toggle("has-custom-art", !!asset);
    }
    const rightArt = document.querySelector(".gacha-art");
    if (rightArt) {
      const asset = themeAssetFor(GACHA_RIGHT_THEME_KEY);
      if (asset) rightArt.style.backgroundImage = `url("${asset.url}")`;
      else if (rightArt.dataset.defaultArt) rightArt.style.backgroundImage = `url("${rightArt.dataset.defaultArt}")`;
      rightArt.classList.toggle("has-custom-art", !!asset);
    }
  }

  async function mediaPut(key, value) {
    const db = await openMediaDB();
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction("files", "readwrite");
        tx.objectStore("files").put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    } finally { db.close(); }
  }

  async function mediaDelete(key) {
    const db = await openMediaDB();
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction("files", "readwrite");
        tx.objectStore("files").delete(key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    } finally { db.close(); }
  }

  function canPublishMediaKey(key) {
    return key === "custom-wallpaper" || key === "commission-art"
      || key.startsWith("theme:") || key.startsWith("novel:") || key.startsWith("commission:") || key.startsWith("gallery:") || key.startsWith("oc:") || key.startsWith("music:");
  }

  async function readAllMediaRecords() {
    const db = await openMediaDB();
    try {
      return await new Promise((resolve, reject) => {
        const records = [];
        const tx = db.transaction("files", "readonly");
        const request = tx.objectStore("files").openCursor();
        request.onsuccess = () => {
          const cursor = request.result;
          if (!cursor) { resolve(records); return; }
          records.push({ key: String(cursor.key), value: cursor.value });
          cursor.continue();
        };
        request.onerror = () => reject(request.error);
      });
    } finally { db.close(); }
  }

  function buildGuestLocalData() {
    const data = {};
    for (const key of [OC_KEY, NOVELS_KEY, COMMISSIONS_KEY, COMMISSION_VIEW_KEY, COMMISSION_TAGS_KEY, GALLERY_KEY, GALLERY_TAGS_KEY, GALLERY_VIEW_KEY, GALLERY_CATEGORIES_KEY, MUSIC_KEY]) {
      try {
        const value = localStorage.getItem(key);
        if (value !== null) data[key] = value;
      } catch (e) {}
    }
    const home = JSON.parse(JSON.stringify(settings));
    if (home.wallpaper === "custom" && !customWallpaperUrl) home.wallpaper = C.wallpapers[0].id;
    if (home.wallpaper === "wallpaper-engine" && !(wallpaperEngineInfo && wallpaperEngineInfo.captured)) home.wallpaper = C.wallpapers[0].id;
    data[STORAGE_KEY] = JSON.stringify(home);
    data[COMMISSION_VIEW_KEY] = commissionView;
    data[GALLERY_CATEGORIES_KEY] = JSON.stringify([...galleryCategories]);
    data[MUSIC_STATE_KEY] = JSON.stringify({ ...musicState, wantsPlay: true, autoSeason: true });
    return data;
  }

  function referencedGuestMediaKeys() {
    // Only files still connected to the visible profile need to enter the guest snapshot.
    // Replaced/abandoned uploads can stay behind in IndexedDB; they used to inflate the upload list.
    const keys = new Set(themeAssetKeys());
    keys.add("commission-art");
    keys.add(OC_SHARED_BG_KEY);
    if (settings.wallpaper === "custom") keys.add("custom-wallpaper");
    ocProfiles.forEach((profile) => {
      ["card", "intro", ...profile.variants.map((variant) => ocVariantSlot(variant.id))]
        .forEach((slot) => keys.add(ocImageKey(profile.id, slot)));
    });
    novelProfiles.forEach((profile) => novelMediaKeysFor(profile).forEach((key) => keys.add(key)));
    commissionItems.forEach((item) => keys.add(`commission:${item.id}`));
    galleryItems.forEach((item) => keys.add(`gallery:${item.id}`));
    musicTracks.forEach((track) => { if (!track.builtin) keys.add(`music:${track.id}`); });
    return keys;
  }

  async function publishGuestSite() {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能再次发布。"); return; }
    if (publishGuestBusy) { toast("正在生成游客站，请稍候…"); return; }
    publishGuestBusy = true;
    publishGuestState.busy = true;
    publishGuestState.result = null;
    publishGuestState.error = "";
    try {
      closeLayers();
      toast("正在整理游客站的资料与图片…");
      const localData = buildGuestLocalData();
      const eligibleRecords = (await readAllMediaRecords()).filter((record) => record.value && record.value.blob instanceof Blob && canPublishMediaKey(record.key));
      const referencedKeys = referencedGuestMediaKeys();
      const records = eligibleRecords.filter((record) => referencedKeys.has(record.key));
      const omittedUnused = eligibleRecords.length - records.length;
      if (omittedUnused > 0) toast(`正在整理游客站：已跳过 ${omittedUnused} 个未使用的旧文件…`);
      const assets = records.map((record) => {
        const blob = record.value.blob;
        const meta = {};
        for (const name of ["name", "type", "kind"]) {
          if (record.value[name] !== undefined) meta[name] = String(record.value[name]);
        }
        return { key: record.key, name: String(record.value.name || record.key), type: blob.type || String(record.value.type || "application/octet-stream"), size: blob.size, meta };
      });
      let response = await fetch("/api/publish/start", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ localData, assets }),
      });
      let payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.ok) throw Error(payload.error || `HTTP ${response.status}`);
      const id = payload.id;
      // A few local connections in parallel keep large libraries responsive; the server writes each
      // index independently and still verifies that every manifest entry arrived before packaging.
      let nextUpload = 0;
      let done = 0;
      let lastProgress = -1;
      const workers = Array.from({ length: Math.min(4, records.length) }, async () => {
        while (nextUpload < records.length) {
          const index = nextUpload++;
          const record = records[index];
          let lastUploadError = null;
          for (let attempt = 1; attempt <= 4; attempt++) {
            try {
              const uploadResponse = await fetch(`/api/publish/asset?id=${encodeURIComponent(id)}&index=${index}`, {
                method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: record.value.blob,
              });
              const uploadPayload = await uploadResponse.json().catch(() => ({}));
              if (!uploadResponse.ok || !uploadPayload.ok) throw Error(uploadPayload.error || `上传文件失败：HTTP ${uploadResponse.status}`);
              lastUploadError = null;
              break;
            } catch (error) {
              lastUploadError = error;
              if (attempt < 4) await new Promise((resolve) => setTimeout(resolve, attempt * 450));
            }
          }
          if (lastUploadError) throw Error(`上传第 ${index + 1}/${records.length} 个文件失败（${record.key}）：${lastUploadError.message || lastUploadError}`);
          done += 1;
          if (records.length > 8 && (done === records.length || done % 5 === 0) && done !== lastProgress) {
            lastProgress = done;
            toast(`正在打包游客站 ${done}/${records.length}…`);
          }
        }
      });
      await Promise.all(workers);
      response = await fetch("/api/publish/finish", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }),
      });
      payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.ok) throw Error(payload.error || `HTTP ${response.status}`);
      payload.omittedUnused = omittedUnused;
      publishGuestState.result = payload;
      const summary = payload.summary || {};
      toast(`游客站已生成：${summary.ocProfiles || 0} 位 OC、${summary.commissionItems || 0} 张稿件、${summary.mediaFiles || 0} 份使用中的文件${omittedUnused ? `；已跳过 ${omittedUnused} 个未使用的旧文件` : ""}；见 published/guest-site.zip`);
    } catch (error) {
      publishGuestState.error = String(error && error.message ? error.message : error);
      toast("生成游客站失败：" + publishGuestState.error);
      console.error("PUBLISH_GUEST_FAILED", error);
    } finally {
      publishGuestBusy = false;
      publishGuestState.busy = false;
    }
  }

  async function restoreCustomWallpaper() {
    const guestWallpaper = guestMedia("custom-wallpaper");
    if (guestWallpaper) {
      customWallpaper = { name: guestWallpaper.name, type: guestWallpaper.type, kind: guestWallpaper.kind };
      customWallpaperUrl = guestWallpaper.url;
    } else try {
      const record = await mediaGet("custom-wallpaper");
      if (record && record.blob) {
        customWallpaper = record;
        customWallpaperUrl = URL.createObjectURL(record.blob);
      }
    } catch (e) {}
    const guestCommissionArt = guestMedia("commission-art");
    if (guestCommissionArt) {
      commissionArt = { name: guestCommissionArt.name, type: guestCommissionArt.type, kind: "image" };
      commissionArtUrl = guestCommissionArt.url;
    } else try {
      const art = await mediaGet("commission-art");
      if (art && art.blob) {
        commissionArt = art;
        commissionArtUrl = URL.createObjectURL(art.blob);
      }
    } catch (e) {}
    if (settings.wallpaper === "custom" && !customWallpaperUrl) {
      settings.wallpaper = C.wallpapers[0].id;
      persistSettings();
    }
    renderWallpaperOptions();
    updateCommissionArtControls();
  }

  async function restoreCommissionItems() {
    commissionItems = [];
    let metas = [];
    let titleChanged = false;
    try { metas = JSON.parse(localStorage.getItem(COMMISSIONS_KEY) || "[]"); } catch (e) {}
    if (!Array.isArray(metas)) metas = [];
    for (const meta of metas) {
      if (!meta || !meta.id) continue;
      try {
        const guest = guestMedia(`commission:${meta.id}`);
        const record = guest ? null : await mediaGet(`commission:${meta.id}`);
        if (guest || (record && record.blob)) {
          const fileName = String(meta.fileName || "");
          const rawTitle = String(meta.title || "").trim();
          let title = rawTitle;
          let titleCustom = meta.titleCustom === true;
          if (rawTitle && rawTitle === commissionTitleFromFile(fileName) && !titleCustom) {
            title = "";
          } else if (title && !titleCustom) {
            titleCustom = true;
          }
          if (!title) titleCustom = false;
          if (title !== rawTitle) titleChanged = true;
          commissionItems.push({
            id: String(meta.id),
            title,
            titleCustom,
            tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
            fileName,
            createdAt: Number(meta.createdAt) || 0,
            pinned: meta.pinned === true,
            pinnedAt: Number(meta.pinnedAt) || 0,
            url: guest ? guest.url : URL.createObjectURL(record.blob),
          });
        }
      } catch (e) {}
    }
    if (titleChanged) persistCommissionMeta();
  }

  function persistCommissionMeta() {
    try {
      const metas = commissionItems.map((item) => ({
        id: item.id,
        title: item.title,
        titleCustom: item.titleCustom === true,
        tags: item.tags || [],
        fileName: item.fileName || "",
        createdAt: item.createdAt || 0,
        pinned: item.pinned === true,
        pinnedAt: item.pinnedAt || 0,
      }));
      localStorage.setItem(COMMISSIONS_KEY, JSON.stringify(metas));
    } catch (e) {}
  }

  async function restoreGalleryItems() {
    galleryItems = [];
    let metas = [];
    try { metas = JSON.parse(localStorage.getItem(GALLERY_KEY) || "[]"); } catch (e) {}
    if (!Array.isArray(metas)) metas = [];
    // Forward migration: a category referenced by an existing picture is never dropped,
    // even if the separate category list was missing (older local data / older guest snapshot).
    let categoriesChanged = false;
    for (const meta of metas) {
      if (!meta) continue;
      const name = cleanGalleryCategoryName(meta.category);
      if (!name || name === "全部" || Array.from(name).length > GALLERY_CATEGORY_MAX_NAME) continue;
      if (galleryCategories.some((item) => item.toLocaleLowerCase() === name.toLocaleLowerCase())) continue;
      if (galleryCategories.length < GALLERY_CATEGORY_LIMIT) { galleryCategories.push(name); categoriesChanged = true; }
    }
    if (categoriesChanged) persistGalleryCategories();
    renderGalleryCategoryOptions();
    for (const meta of metas) {
      if (!meta || !meta.id) continue;
      try {
        const guest = guestMedia(`gallery:${meta.id}`);
        const record = guest ? null : await mediaGet(`gallery:${meta.id}`);
        if (guest || (record && record.blob)) {
          galleryItems.push({
            id: String(meta.id),
            category: galleryCategoryCanonical(meta.category),
            tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
            fileName: String(meta.fileName || ""),
            createdAt: Number(meta.createdAt) || 0,
            pinned: meta.pinned === true,
            pinnedAt: Number(meta.pinnedAt) || 0,
            url: guest ? guest.url : URL.createObjectURL(record.blob),
          });
        }
      } catch (e) {}
    }
  }

  function persistGalleryMeta() {
    try {
      const metas = galleryItems.map((item) => ({
        id: item.id,
        category: galleryCategoryCanonical(item.category),
        tags: item.tags || [],
        fileName: item.fileName || "",
        createdAt: item.createdAt || 0,
        pinned: item.pinned === true,
        pinnedAt: item.pinnedAt || 0,
      }));
      localStorage.setItem(GALLERY_KEY, JSON.stringify(metas));
    } catch (e) {}
  }

  function newOcId(prefix = "oc") {
    return (window.crypto && typeof window.crypto.randomUUID === "function")
      ? `${prefix}-${window.crypto.randomUUID()}`
      : `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  function newOcVariantId() {
    return newOcId("ocv");
  }

  function normalizeOcColor(value, fallback = "#e2a071") {
    let color = String(value || "").trim().toLowerCase();
    if (/^#[0-9a-f]{3}$/.test(color)) color = "#" + color.slice(1).split("").map((ch) => ch + ch).join("");
    return /^#[0-9a-f]{6}$/.test(color) ? color : normalizeOcColor(fallback, "#e2a071");
  }

  function ocColorForAccent(accent) {
    return OC_ACCENT_COLORS[accent] || "#e2a071";
  }

  function defaultOcCrop() {
    return { zoom: OC_CROP_DEFAULT_ZOOM, x: 50, y: 50, rotation: 0 };
  }

  function normalizeOcCrop(raw) {
    const source = raw && typeof raw === "object" ? raw : {};
    const number = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
    return {
      zoom: Math.max(CROP_MIN_ZOOM, Math.min(CROP_MAX_ZOOM, number(source.zoom, OC_CROP_DEFAULT_ZOOM))),
      x: Math.max(0, Math.min(100, number(source.x, 50))),
      y: Math.max(0, Math.min(100, number(source.y, 50))),
      rotation: normalizedCropRotation(source.rotation),
    };
  }

  function defaultOcArtLayout() {
    return { x: 0, y: 0, scale: 100 };
  }

  function normalizeOcArtLayout(raw) {
    const source = raw && typeof raw === "object" ? raw : {};
    const number = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    return {
      x: Math.round(clamp(number(source.x, 0), -OC_ART_POSITION_LIMIT, OC_ART_POSITION_LIMIT) * 10) / 10,
      y: Math.round(clamp(number(source.y, 0), -OC_ART_POSITION_LIMIT, OC_ART_POSITION_LIMIT) * 10) / 10,
      scale: Math.round(clamp(number(source.scale, 100), OC_ART_SCALE_MIN, OC_ART_SCALE_MAX)),
    };
  }

  function ocArtLayoutForVariant(variant) {
    return normalizeOcArtLayout(variant && variant.layout);
  }

  function ocHexToRgb(color) {
    const match = /^#([0-9a-f]{6})$/i.exec(String(color || ""));
    if (!match) return null;
    const number = parseInt(match[1], 16);
    return [(number >> 16) & 255, (number >> 8) & 255, number & 255];
  }

  function ocReadableInk(color) {
    const rgb = ocHexToRgb(normalizeOcColor(color));
    const channels = rgb.map((part) => {
      const value = part / 255;
      return value <= .04045 ? value / 12.92 : Math.pow((value + .055) / 1.055, 2.4);
    });
    const luminance = .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
    return luminance > .45 ? "#29435d" : "#ffffff";
  }

  function ocInitial(name) {
    return Array.from(String(name || "?").trim())[0] || "?";
  }

  function ocDefaultDetails() {
    return [{ label: "简介", value: "" }, ...OC_DEFAULT_DETAIL_LABELS.map((label) => ({ label, value: "" }))];
  }

  function ocImageKey(id, slot) {
    return `oc:${id}:${slot}`;
  }

  function ocImageUrl(id, slot) {
    return ocImageUrls.get(ocImageKey(id, slot)) || "";
  }

  function ocVariantSlot(variantId) {
    return `variant:${variantId}`;
  }

  function normalizeOcProfile(raw, index = 0) {
    const source = raw && typeof raw === "object" ? raw : {};
    const usedVariantIds = new Set();
    const usedVariantLabels = new Set();
    const variants = [];
    (Array.isArray(source.variants) ? source.variants : []).forEach((rawVariant, variantIndex) => {
      const item = rawVariant && typeof rawVariant === "object" ? rawVariant : {};
      let variantId = String(item.id || "").trim();
      if (!variantId || usedVariantIds.has(variantId)) variantId = newOcVariantId();
      while (usedVariantIds.has(variantId)) variantId = newOcVariantId();
      usedVariantIds.add(variantId);
      let label = String(item.label || "").trim().slice(0, 24) || `立绘${variantIndex + 1}`;
      if (label === "默认立绘") label = `立绘${variantIndex + 1}`;
      const autoLabel = label.match(/^立绘\s+(\d+)$/);
      if (autoLabel) label = `立绘${autoLabel[1]}`;
      const baseLabel = label;
      let labelSuffix = 2;
      while (usedVariantLabels.has(label.toLowerCase())) label = `${baseLabel} ${labelSuffix++}`;
      usedVariantLabels.add(label.toLowerCase());
      variants.push({
        id: variantId,
        label,
        imageName: String(item.imageName || ""),
        layout: normalizeOcArtLayout(item.layout),
      });
    });
    if (!variants.length) variants.push({ id: newOcVariantId(), label: "立绘1", imageName: "", layout: defaultOcArtLayout() });
    const selectedVariant = variants.find((variant) => variant.id === String(source.selectedVariantId || "")) || variants[0];
    const details = Array.isArray(source.details)
      ? source.details.map((row) => ({
        label: String(row && row.label != null ? row.label : "").trim().slice(0, 24),
        value: String(row && row.value != null ? row.value : "").trim().slice(0, 240),
      }))
      : ocDefaultDetails();
    return {
      id: String(source.id || "").trim() || newOcId("oc"),
      name: String(source.name || "").trim().slice(0, 40) || `未命名角色 ${index + 1}`,
      roman: String(source.roman || "").trim().slice(0, 80),
      color: normalizeOcColor(source.color, ocColorForAccent(source.accent)),
      cardImageName: String(source.cardImageName || ""),
      introImageName: String(source.introImageName || ""),
      cardCrop: normalizeOcCrop(source.cardCrop),
      introCrop: normalizeOcCrop(source.introCrop),
      details,
      variants,
      selectedVariantId: selectedVariant.id,
    };
  }

  function ocSeedProfiles() {
    const cards = C.sections && C.sections.oc && Array.isArray(C.sections.oc.cards) ? C.sections.oc.cards : [];
    return cards.map((card, index) => normalizeOcProfile({
      id: newOcId("oc"),
      name: String(card.title || "").trim() || `未命名角色 ${index + 1}`,
      roman: "",
      color: ocColorForAccent(card.accent),
      cardImageName: "",
      introImageName: "",
      details: [{ label: "简介", value: String(card.desc || "").trim() }, ...OC_DEFAULT_DETAIL_LABELS.map((label) => ({ label, value: "" }))],
      variants: [{ id: newOcVariantId(), label: "立绘1", imageName: "", layout: defaultOcArtLayout() }],
    }, index));
  }

  function persistOcProfiles() {
    localStorage.setItem(OC_KEY, JSON.stringify(ocProfiles));
  }

  async function restoreOcProfiles() {
    let raw = null;
    try { raw = localStorage.getItem(OC_KEY); } catch (e) {}
    if (raw === null) {
      ocProfiles = ocSeedProfiles();
      try { persistOcProfiles(); } catch (e) {}
    } else {
      let parsed = [];
      try { parsed = JSON.parse(raw); } catch (e) { parsed = []; }
      if (!Array.isArray(parsed)) parsed = [];
      ocProfiles = parsed.map((item, index) => normalizeOcProfile(item, index));
    }
    ocImageUrls.forEach((url) => { try { URL.revokeObjectURL(url); } catch (e) {} });
    ocImageUrls = new Map();
    const jobs = [];
    ocProfiles.forEach((profile) => {
      ocProfileSlots(profile).forEach((slot) => {
        const key = ocImageKey(profile.id, slot);
        const guest = guestMedia(key);
        if (guest) { ocImageUrls.set(key, guest.url); return; }
        jobs.push(mediaGet(key).then((record) => {
          if (record && record.blob) ocImageUrls.set(key, URL.createObjectURL(record.blob));
        }).catch(() => {}));
      });
    });
    await Promise.all(jobs);
    try {
      const sharedGuest = guestMedia(OC_SHARED_BG_KEY);
      if (sharedGuest) ocImageUrls.set(OC_SHARED_BG_KEY, sharedGuest.url);
      else {
        const sharedRecord = await mediaGet(OC_SHARED_BG_KEY);
        if (sharedRecord && sharedRecord.blob) ocImageUrls.set(OC_SHARED_BG_KEY, URL.createObjectURL(sharedRecord.blob));
      }
    } catch (e) {}
    if (state.section === "oc") {
      if (state.ocId) {
        if (ocProfileById(state.ocId)) renderOcDetail();
        else { state.ocId = null; state.ocVariantId = null; }
      } else if (state.ready) renderOcMembers();
    }
  }

  function updateOcSharedBackgroundControls() {
    const hasBackground = !!(ocImageUrls.get(OC_SHARED_BG_KEY) || "");
    const upload = $("#ocSharedBgUploadBtn");
    const reset = $("#ocSharedBgResetBtn");
    const status = $("#ocSharedBgStatus");
    if (!upload || !status) return;
    upload.textContent = hasBackground ? "更换共享背景" : "上传共享背景";
    if (reset) reset.classList.toggle("hidden", !hasBackground);
    status.textContent = hasBackground
      ? "当前已设置为所有 OC 角色共用的自定义背景。"
      : "当前使用角色立绘自动模糊背景。";
  }

  async function saveOcSharedBackgroundFile(file, alreadyCropped = false) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能修改人物页背景。"); return; }
    if (!file) return;
    const isImage = String(file.type || "").startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(file.name || "");
    if (!isImage) { toast("OC 人物页背景请选择一张图片。"); return; }
    if (file.size > 80 * 1024 * 1024) { toast("图片太大了，请控制在 80MB 以内。"); return; }
    if (!alreadyCropped) {
      startAssetCrop(file, {
        title: "裁剪 OC 人物页共享背景",
        aspect: 424 / 742,
        ratioText: "取景框与 OC 角色档案背景显示区域同比例 · 可拖动、缩放、旋转",
        commit: (cropped) => saveOcSharedBackgroundFile(cropped, true),
      });
      return;
    }
    try {
      const ext = /png/i.test(file.type) ? "png" : (/webp/i.test(file.type) ? "webp" : (/gif/i.test(file.type) ? "gif" : "jpg"));
      await mediaPut(OC_SHARED_BG_KEY, { blob: file, name: `OC共享背景.${ext}`, type: file.type || "image/png", kind: "image" });
      const old = ocImageUrls.get(OC_SHARED_BG_KEY);
      if (old && old.startsWith("blob:")) { try { URL.revokeObjectURL(old); } catch (e) {} }
      ocImageUrls.set(OC_SHARED_BG_KEY, URL.createObjectURL(file));
      updateOcSharedBackgroundControls();
      if (state.section === "oc" && state.ocId) renderOcDetail();
      toast("OC 人物页共享背景已更新，所有角色都会使用这张背景。");
    } catch (e) { toast("保存 OC 共享背景失败：" + (e.message || e)); }
  }

  async function resetOcSharedBackground() {
    if (READ_ONLY_SHARE) return;
    try {
      await mediaDelete(OC_SHARED_BG_KEY);
      const old = ocImageUrls.get(OC_SHARED_BG_KEY);
      if (old && old.startsWith("blob:")) { try { URL.revokeObjectURL(old); } catch (e) {} }
      ocImageUrls.delete(OC_SHARED_BG_KEY);
      updateOcSharedBackgroundControls();
      if (state.section === "oc" && state.ocId) renderOcDetail();
      toast("已恢复随当前角色立绘变化的自动背景。");
    } catch (e) { toast("恢复自动背景失败：" + (e.message || e)); }
  }

  function ocProfileById(id) {
    return ocProfiles.find((profile) => profile.id === id) || null;
  }

  function ocProfileSlots(profile) {
    return ["card", "intro", ...profile.variants.map((variant) => ocVariantSlot(variant.id))];
  }

  function ocCardImageUrl(profile) {
    if (!profile) return "";
    const dedicated = ocImageUrl(profile.id, "card");
    if (dedicated) return dedicated;
    for (const variant of profile.variants) {
      const url = ocImageUrl(profile.id, ocVariantSlot(variant.id));
      if (url) return url;
    }
    return "";
  }

  function ocActiveVariant(profile) {
    if (!profile || !profile.variants.length) return null;
    return profile.variants.find((variant) => variant.id === state.ocVariantId)
      || profile.variants.find((variant) => variant.id === profile.selectedVariantId)
      || profile.variants[0];
  }

  function ocMemberCardMarkup(profile) {
    const color = normalizeOcColor(profile.color);
    const imageUrl = ocCardImageUrl(profile);
    const name = profile.name || "未命名角色";
    const photo = imageUrl
      ? `<span class="oc-crop-media oc-member-media"><img src="${esc(imageUrl)}" alt="" loading="lazy"></span>`
      : `<span class="oc-member-fallback" aria-hidden="true">${esc(ocInitial(name))}</span>`;
    return `<button class="oc-member-card" type="button" data-oc-open="${esc(profile.id)}" style="--oc-color:${color};--oc-ink:${ocReadableInk(color)}" aria-label="打开${esc(name)}的角色档案">
      <span class="oc-member-photo">${photo}</span>
      <span class="oc-member-label"><span class="oc-member-icon" aria-hidden="true"></span><span class="oc-member-name">${esc(name)}</span></span>
    </button>`;
  }

  function renderOcMembers() {
    if (state.section !== "oc" || state.ocId) return;
    const container = $("#sectionCards");
    state.ready = true;
    container.className = "section-cards oc-member-grid";
    $("#sectionCount").textContent = `${ocProfiles.length} 位`;
    const head = `<div class="oc-members-head">
      <div class="oc-members-copy"><span>MEMBERS</span><strong>成员 <small>${ocProfiles.length}</small></strong></div>
      <button class="oc-add-btn" id="ocCreateBtn" type="button" data-oc-create>＋ 新建角色</button>
    </div>`;
    const cards = ocProfiles.map((profile) => ocMemberCardMarkup(profile)).join("");
    const empty = ocProfiles.length ? "" : `<div class="oc-members-empty">
      <div class="oc-members-empty-mark" aria-hidden="true">✎</div>
      <strong>还没有 OC</strong>
      <p>新建第一位角色，再给她上传成员卡头像、立绘和自我介绍图片。</p>
      <button class="oc-add-btn" type="button" data-oc-create>＋ 新建第一位角色</button>
    </div>`;
    container.innerHTML = head + cards + empty;
    if (ocProfiles.length) paintOcMemberCrops();
  }

  async function paintOcMemberCrops() {
    const cards = Array.from(document.querySelectorAll("#sectionCards .oc-member-card"));
    for (const card of cards) {
      const media = card.querySelector(".oc-member-media");
      if (!media) continue;
      const profile = ocProfileById(card.dataset.ocOpen);
      if (!profile) continue;
      const url = ocCardImageUrl(profile);
      if (!url) continue;
      let size = null;
      const cacheKey = `oc-member-crop:${url}`;
      try {
        if (sourceSizeCache.has(cacheKey)) size = sourceSizeCache.get(cacheKey);
        else {
          size = await loadImageSize(url);
          sourceSizeCache.set(cacheKey, size);
        }
      } catch (e) { continue; }
      if (!media.isConnected || !card.isConnected) continue;
      const crop = normalizeOcCrop(profile.cardCrop);
      if (paintVideoCrop(media.querySelector("img"), crop, size)) applyCropRotation(media, crop);
    }
  }

  function openOcDetail(id) {
    const profile = ocProfileById(id);
    if (!profile) { toast("没有找到这个角色的档案。"); return; }
    closeLayers();
    state.ocListScrollTop = $("#content").scrollTop;
    state.ocId = id;
    state.ocVariantId = profile.variants.some((variant) => variant.id === profile.selectedVariantId)
      ? profile.selectedVariantId
      : (profile.variants[0] ? profile.variants[0].id : null);
    $("#sectionView").classList.add("hidden");
    $("#ocDetailView").classList.remove("hidden");
    $("#content").scrollTop = 0;
    renderOcDetail();
  }

  function closeOcDetail() {
    cancelOcArtPlacement();
    state.ocId = null;
    state.ocVariantId = null;
    $("#ocDetailView").classList.add("hidden");
    $("#sectionView").classList.remove("hidden");
    document.title = `${C.sections.oc.title || "OC 展示"}｜${C.site.name}`;
    renderOcMembers();
    $("#content").scrollTop = state.ocListScrollTop || 0;
  }

  function renderOcDetail() {
    const profile = state.ocId ? ocProfileById(state.ocId) : null;
    if (!profile) { closeOcDetail(); return; }
    if (ocArtPlacement) cancelOcArtPlacement();
    const activeVariant = ocActiveVariant(profile);
    if (activeVariant) state.ocVariantId = activeVariant.id;
    const color = normalizeOcColor(profile.color);
    const stage = $("#ocDetailStage");
    stage.style.setProperty("--oc-color", color);
    stage.style.setProperty("--oc-ink", ocReadableInk(color));
    const name = profile.name || "未命名角色";
    document.title = `${name}｜${C.site.name}`;
    setText("#ocDetailName", name);
    const roman = $("#ocDetailRoman");
    roman.textContent = profile.roman || "";
    roman.classList.toggle("hidden", !profile.roman);
    const variantUrl = activeVariant ? ocImageUrl(profile.id, ocVariantSlot(activeVariant.id)) : "";
    const art = $("#ocDetailArt");
    const artEmpty = $("#ocDetailArtEmpty");
    const bg = $("#ocDetailBg");
    const sharedBgUrl = ocImageUrls.get(OC_SHARED_BG_KEY) || "";
    if (variantUrl) {
      art.src = variantUrl;
      art.alt = `${name} 立绘`;
      art.hidden = false;
      art.classList.remove("hidden");
      artEmpty.classList.add("hidden");
      bg.style.backgroundImage = `url("${variantUrl}")`;
      stage.classList.add("has-oc-art");
    } else {
      art.hidden = true;
      art.classList.add("hidden");
      art.removeAttribute("src");
      artEmpty.classList.remove("hidden");
      bg.style.backgroundImage = "none";
      stage.classList.remove("has-oc-art");
    }
    if (sharedBgUrl) {
      bg.style.backgroundImage = `url("${sharedBgUrl}")`;
      stage.classList.add("has-shared-bg");
      stage.classList.remove("has-oc-art");
    } else {
      stage.classList.remove("has-shared-bg");
    }
    const artEditBtn = $("#ocArtEditBtn");
    artEditBtn.disabled = !variantUrl;
    artEditBtn.title = variantUrl ? "自由摆放立绘的大小和位置" : "上传本版本的立绘后可自由摆放";
    applyOcDetailArtLayout(ocArtLayoutForVariant(activeVariant));
    const introUrl = ocImageUrl(profile.id, "intro");
    const introImage = $("#ocIntroImage");
    const introMedia = $("#ocIntroMedia");
    const introCard = $("#ocIntroCard");
    introCard.classList.toggle("has-image", !!introUrl);
    introCard.setAttribute("aria-label", introUrl ? "更换自我介绍图片" : "上传自我介绍图片");
    if (introUrl) {
      introImage.src = introUrl;
      introImage.alt = `${name} 的自我介绍图片`;
      introImage.hidden = false;
      introImage.classList.remove("hidden");
      introMedia.hidden = false;
      introMedia.classList.remove("hidden");
      $("#ocIntroPlaceholder").classList.add("hidden");
      paintOcIntroCrop(profile, introUrl);
    } else {
      introImage.hidden = true;
      introImage.classList.add("hidden");
      introImage.removeAttribute("src");
      introMedia.hidden = true;
      introMedia.classList.add("hidden");
      introMedia.style.transform = "none";
      introMedia.style.backgroundColor = "";
      $("#ocIntroPlaceholder").classList.remove("hidden");
    }
    const infoRows = (profile.details || []).map((row) => ({
      label: String(row.label || "").trim(),
      value: String(row.value || "").trim(),
    })).filter((row) => row.label && row.value);
    $("#ocDetailInfo").innerHTML = infoRows.length
      ? infoRows.map((row) => `<div class="oc-info-row"><span class="oc-info-label">${esc(row.label)}</span><span class="oc-info-value">${esc(row.value)}</span></div>`).join("")
      : `<div class="oc-info-empty">还没有填写角色情报。点右上角「编辑角色」补充生日、兴趣等资料。</div>`;
    const label = $("#ocVariantLabel");
    label.textContent = activeVariant ? activeVariant.label : "立绘1";
    const menu = $("#ocVariantMenu");
    menu.innerHTML = profile.variants.map((variant) => `<button class="oc-variant-option${activeVariant && variant.id === activeVariant.id ? " is-active" : ""}" type="button" role="option" aria-selected="${activeVariant && variant.id === activeVariant.id}" data-oc-variant="${esc(variant.id)}"><span class="oc-variant-dot" aria-hidden="true"></span><span>${esc(variant.label)}</span><span class="oc-variant-check" aria-hidden="true">✓</span></button>`).join("");
    menu.classList.add("hidden");
    const button = $("#ocVariantBtn");
    button.setAttribute("aria-expanded", "false");
    button.title = `切换立绘版本（当前：${label.textContent}）`;
    layoutOcDetailPanels();
    observeOcDetailLayout();
    requestAnimationFrame(layoutOcDetailPanels);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(layoutOcDetailPanels));
  }

  function layoutOcDetailPanels() {
    const stage = $("#ocDetailStage");
    const view = $("#ocDetailView");
    if (!stage || !view || view.classList.contains("hidden")) return;
    const right = stage.querySelector(".oc-detail-right");
    const namecard = stage.querySelector(".oc-namecard");
    const actions = stage.querySelector(".oc-action-row");
    const intro = $("#ocIntroCard");
    const info = $("#ocDetailInfo");
    if (!right || !namecard || !actions || !intro || !info) return;
    const stageRect = stage.getBoundingClientRect();
    const viewScale = stage.offsetWidth ? stageRect.width / stage.offsetWidth : 1;
    const infoTop = (info.getBoundingClientRect().top - stageRect.top) / viewScale;
    const groupHeight = intro.offsetTop + intro.offsetHeight - actions.offsetTop;
    const infoPill = stage.querySelector(".oc-info-pill");
    const anchorBottom = infoPill
      ? (infoPill.getBoundingClientRect().bottom - stageRect.top) / viewScale
      : infoTop;
    const gap = anchorBottom - right.offsetTop - namecard.offsetHeight - groupHeight;
    const safeGap = `${Math.max(18, Math.round(gap * 100) / 100)}px`;
    stage.style.setProperty("--oc-action-gap", safeGap);
    actions.style.marginTop = safeGap;
  }

  function observeOcDetailLayout() {
    if (ocDetailLayoutObserver || typeof ResizeObserver === "undefined") return;
    const targets = [
      $("#ocDetailStage") && $("#ocDetailStage").querySelector(".oc-namecard"),
      $("#ocDetailInfo"),
      $("#ocIntroCard"),
    ].filter(Boolean);
    ocDetailLayoutObserver = new ResizeObserver(() => {
      requestAnimationFrame(layoutOcDetailPanels);
    });
    targets.forEach((target) => ocDetailLayoutObserver.observe(target));
  }

  async function paintOcIntroCrop(profile, url) {
    let size = null;
    const cacheKey = `oc-intro-crop:${url}`;
    try {
      if (sourceSizeCache.has(cacheKey)) size = sourceSizeCache.get(cacheKey);
      else {
        size = await loadImageSize(url);
        sourceSizeCache.set(cacheKey, size);
      }
    } catch (e) { return; }
    if (state.ocId !== profile.id || ocImageUrl(profile.id, "intro") !== url) return;
    const media = $("#ocIntroMedia");
    if (!media || !media.isConnected || media.hidden) return;
    const image = media.querySelector("img");
    if (!image) return;
    const crop = normalizeOcCrop(profile.introCrop);
    if (paintVideoCrop(image, crop, size)) applyCropRotation(media, crop);
  }

  function applyOcDetailArtLayout(layout) {
    const normalized = normalizeOcArtLayout(layout);
    const stage = $("#ocDetailStage");
    const art = $("#ocDetailArt");
    if (!stage || !art) return normalized;
    const width = stage.clientWidth || 424;
    const height = stage.clientHeight || 792;
    art.style.setProperty("--oc-art-x", `${(normalized.x / 100 * width).toFixed(2)}px`);
    art.style.setProperty("--oc-art-y", `${(normalized.y / 100 * height).toFixed(2)}px`);
    art.style.setProperty("--oc-art-scale", String(normalized.scale / 100));
    if (ocArtPlacement) {
      const input = $("#ocArtScaleInput");
      const output = $("#ocArtScaleValue");
      if (input && input.value !== String(normalized.scale)) input.value = String(normalized.scale);
      if (output) output.textContent = `${normalized.scale}%`;
    }
    return normalized;
  }

  function refreshOcDetailArtLayout() {
    if (!state.ocId || !$("#ocDetailView") || $("#ocDetailView").classList.contains("hidden")) return;
    if (ocArtPlacement) { applyOcDetailArtLayout(ocArtPlacement.layout); return; }
    const profile = ocProfileById(state.ocId);
    if (profile) applyOcDetailArtLayout(ocArtLayoutForVariant(ocActiveVariant(profile)));
  }

  function startOcArtPlacement() {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能调整立绘。"); return; }
    if (ocArtPlacement) return;
    const profile = ocProfileById(state.ocId);
    const variant = ocActiveVariant(profile);
    const url = profile && variant ? ocImageUrl(profile.id, ocVariantSlot(variant.id)) : "";
    if (!profile || !variant || !url) { toast("请先为这个立绘版本上传图片，再自由摆放。"); return; }
    closeLayers();
    const layout = ocArtLayoutForVariant(variant);
    ocArtPlacement = { variantId: variant.id, layout, original: { ...layout } };
    ocArtDrag = null;
    const stage = $("#ocDetailStage");
    stage.classList.add("is-art-editing");
    stage.classList.remove("is-dragging-art");
    $("#ocArtLayoutBar").classList.remove("hidden");
    applyOcDetailArtLayout(ocArtPlacement.layout);
  }

  function endOcArtPlacementUI() {
    const capturedId = ocArtDrag ? ocArtDrag.pointerId : null;
    const stage = $("#ocDetailStage");
    if (stage && capturedId !== null) {
      try { if (stage.hasPointerCapture(capturedId)) stage.releasePointerCapture(capturedId); } catch (e) {}
    }
    ocArtDrag = null;
    if (stage) stage.classList.remove("is-art-editing", "is-dragging-art");
    const bar = $("#ocArtLayoutBar");
    if (bar) bar.classList.add("hidden");
  }

  function cancelOcArtPlacement() {
    if (!ocArtPlacement) return;
    const placement = ocArtPlacement;
    ocArtPlacement = null;
    endOcArtPlacementUI();
    const profile = ocProfileById(state.ocId);
    const variant = profile && profile.variants.find((item) => item.id === placement.variantId);
    applyOcDetailArtLayout(variant ? ocArtLayoutForVariant(variant) : placement.original);
  }

  function finishOcArtPlacement(save) {
    if (!ocArtPlacement) return;
    const placement = ocArtPlacement;
    const profile = ocProfileById(state.ocId);
    const variant = profile && profile.variants.find((item) => item.id === placement.variantId);
    if (save && variant) {
      const previous = variant.layout;
      variant.layout = normalizeOcArtLayout(placement.layout);
      try {
        persistOcProfiles();
      } catch (error) {
        variant.layout = previous;
        toast("固定立绘失败：" + (error && error.message ? error.message : String(error)));
        return;
      }
      ocArtPlacement = null;
      endOcArtPlacementUI();
      applyOcDetailArtLayout(variant.layout);
      toast("立绘大小和位置已固定。");
      return;
    }
    cancelOcArtPlacement();
  }

  function updateOcArtScale(value) {
    if (!ocArtPlacement) return;
    ocArtPlacement.layout = normalizeOcArtLayout({ ...ocArtPlacement.layout, scale: value });
    applyOcDetailArtLayout(ocArtPlacement.layout);
  }

  function handleOcArtPointerDown(event) {
    if (!ocArtPlacement || event.button !== 0) return;
    if (event.target.closest("#ocArtLayoutBar")) return;
    const stage = $("#ocDetailStage");
    if (!stage || !stage.contains(event.target)) return;
    event.preventDefault();
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    try { stage.setPointerCapture(event.pointerId); } catch (e) {}
    ocArtDrag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: ocArtPlacement.layout.x,
      originY: ocArtPlacement.layout.y,
      rect,
    };
    stage.classList.add("is-dragging-art");
  }

  function handleOcArtPointerMove(event) {
    if (!ocArtDrag || !ocArtPlacement || event.pointerId !== ocArtDrag.pointerId) return;
    const dx = (event.clientX - ocArtDrag.startX) / ocArtDrag.rect.width * 100;
    const dy = (event.clientY - ocArtDrag.startY) / ocArtDrag.rect.height * 100;
    ocArtPlacement.layout = normalizeOcArtLayout({
      ...ocArtPlacement.layout,
      x: ocArtDrag.originX + dx,
      y: ocArtDrag.originY - dy,
    });
    applyOcDetailArtLayout(ocArtPlacement.layout);
  }

  function handleOcArtPointerUp(event) {
    if (!ocArtDrag || event.pointerId !== ocArtDrag.pointerId) return;
    const stage = $("#ocDetailStage");
    try {
      if (stage && stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    } catch (e) {}
    ocArtDrag = null;
    if (stage) stage.classList.remove("is-dragging-art");
  }

  function handleOcArtWheel(event) {
    if (!ocArtPlacement || event.target.closest("#ocArtLayoutBar")) return;
    event.preventDefault();
    updateOcArtScale(ocArtPlacement.layout.scale + (event.deltaY < 0 ? 5 : -5));
  }

  function createNewOcDraft() {
    return {
      id: newOcId("oc"),
      name: "新角色",
      roman: "",
      color: "#e2a071",
      cardImageName: "",
      introImageName: "",
      cardCrop: defaultOcCrop(),
      introCrop: defaultOcCrop(),
      details: ocDefaultDetails(),
      variants: [{ id: newOcVariantId(), label: "立绘1", imageName: "", layout: defaultOcArtLayout() }],
    };
  }

  function ocEditorReleasePreviews() {
    ocEditorState.images.forEach((entry) => {
      if (entry && entry.owned && entry.url) {
        try { URL.revokeObjectURL(entry.url); } catch (e) {}
      }
    });
    ocEditorState.images = new Map();
  }

  function closeOcEditorImmediately() {
    ocEditorReleasePreviews();
    ocEditorState.open = false;
    ocEditorState.draft = null;
    ocEditorState.originalId = "";
    ocEditorState.originalSlots = new Set();
    ocEditorState.activeTab = "basic";
    ocEditorState.targetSlot = "";
    ocEditorState.saving = false;
    ocEditorState.dirty = false;
    ocEditorState.error = "";
    ocEditorState.pendingDelete = false;
    const layer = $("#ocEditorLayer");
    if (layer) layer.classList.add("hidden");
    const input = $("#ocImageFileInput");
    if (input) input.value = "";
  }

  function requestCloseOcEditor() {
    if (!ocEditorState.open) return;
    if (ocEditorState.saving) { toast("正在保存角色资料，请稍候。"); return; }
    if (ocEditorState.dirty) {
      toast("有未保存的角色修改：请先点「保存角色」，或点「取消」放弃修改。");
      return;
    }
    closeOcEditorImmediately();
  }

  function openOcEditor(id = null, initialTab = "basic") {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能编辑角色。"); return; }
    if (ocArtPlacement) cancelOcArtPlacement();
    if (ocEditorState.open) closeOcEditorImmediately();
    const original = id ? ocProfileById(id) : null;
    if (id && !original) { toast("没有找到要编辑的角色。"); return; }
    closeLayers();
    const draft = original ? deepCloneContent(original) : createNewOcDraft();
    const slots = original ? ocProfileSlots(original) : [];
    const images = new Map();
    if (original) {
      slots.forEach((slot) => {
        const url = ocImageUrl(original.id, slot);
        if (!url) return;
        let name = "已上传图片";
        if (slot === "card") name = original.cardImageName || name;
        else if (slot === "intro") name = original.introImageName || name;
        else {
          const variant = original.variants.find((item) => ocVariantSlot(item.id) === slot);
          if (variant && variant.imageName) name = variant.imageName;
        }
        images.set(slot, { file: null, name, url, owned: false, removed: false });
      });
    }
    ocEditorState.open = true;
    ocEditorState.mode = original ? "edit" : "create";
    ocEditorState.originalId = original ? original.id : "";
    ocEditorState.originalSlots = new Set(slots);
    ocEditorState.draft = draft;
    ocEditorState.images = images;
    ocEditorState.activeTab = initialTab || "basic";
    ocEditorState.targetSlot = "";
    ocEditorState.saving = false;
    ocEditorState.dirty = !original;
    ocEditorState.error = "";
    ocEditorState.pendingDelete = false;
    $("#ocEditorLayer").classList.remove("hidden");
    $("#ocEditorBody").scrollTop = 0;
    renderOcEditor();
  }

  function ocEditorFieldMarkup(label, field, value, options = {}) {
    const { maxLength = 80, placeholder = "", hint = "" } = options;
    return `<label class="editor-field"><span>${esc(label)}</span><input data-oc-field="${esc(field)}" type="text" maxlength="${Number(maxLength)}" value="${esc(value ?? "")}" placeholder="${esc(placeholder)}" autocomplete="off" spellcheck="false">${hint ? `<small>${esc(hint)}</small>` : ""}</label>`;
  }

  function ocEditorThumbMarkup(kind, url) {
    if (url && (kind === "card" || kind === "intro")) {
      return `<div class="oc-image-thumb oc-image-thumb-${kind}"><span class="oc-crop-media oc-thumb-media" data-oc-thumb-crop="${kind}"><img src="${esc(url)}" alt=""></span></div>`;
    }
    return `<div class="oc-image-thumb oc-image-thumb-${kind}">${url ? `<img src="${esc(url)}" alt="">` : `<span aria-hidden="true">＋</span>`}</div>`;
  }

  async function paintOcEditorThumbCrops() {
    const draft = ocEditorState.draft;
    if (!draft) return;
    for (const slot of ["card", "intro"]) {
      const media = document.querySelector(`[data-oc-thumb-crop="${slot}"]`);
      if (!media) continue;
      const entry = ocEditorState.images.get(slot);
      if (!entry || entry.removed || !entry.url) continue;
      let size = null;
      try { size = await getWallpaperSourceSize(slot === "card" ? "oc-card" : "oc-intro"); } catch (e) {}
      if (!size || !ocEditorState.open || ocEditorState.draft !== draft || !media.isConnected) continue;
      const crop = cropFor(slot === "card" ? "oc-card" : "oc-intro");
      const image = media.querySelector("img");
      if (image && paintVideoCrop(image, crop, size)) applyCropRotation(media, crop);
    }
  }

  function ocEditorBasicMarkup(draft) {
    const safeColor = normalizeOcColor(draft.color);
    const ink = ocReadableInk(safeColor);
    const displayName = String(draft.name || "").trim() || "未命名角色";
    const displayRoman = String(draft.roman || "").trim() || "Romanized name";
    const deleteArea = ocEditorState.mode === "edit"
      ? `<div class="oc-editor-danger">
          <button class="oc-editor-delete-btn${ocEditorState.pendingDelete ? " is-confirming" : ""}" id="ocEditorDeleteBtn" type="button" data-oc-editor-delete>${ocEditorState.pendingDelete ? "再点一次确认删除" : "删除这个角色"}</button>
          <small>删除后会同时移除该角色的立绘、成员卡头像和自我介绍图片。</small>
        </div>`
      : "";
    return `
      <div class="oc-edit-preview" style="--oc-color:${safeColor};--oc-ink:${ink}">
        <div class="oc-edit-preview-copy"><span>成员卡配色预览</span><strong data-oc-preview-name>${esc(displayName)}</strong><small data-oc-preview-roman>${esc(displayRoman)}</small></div>
        <i class="oc-edit-preview-swatch" aria-hidden="true"></i>
      </div>
      <div class="editor-group">
        <h3>名字与罗马音</h3>
        ${ocEditorFieldMarkup("角色名字", "name", draft.name, { maxLength: 40, hint: "显示在成员卡、角色档案和右上角名牌。" })}
        ${ocEditorFieldMarkup("名字罗马音", "roman", draft.roman, { maxLength: 80, placeholder: "例如 Hoshizora Aria", hint: "显示在右上角名字下方，可留空。" })}
      </div>
      <div class="editor-group">
        <h3>代表色</h3>
        <p class="editor-help">用于成员卡的彩色边框、名字底条，以及角色档案的整体配色。</p>
        <div class="oc-color-editor">
          <input id="ocColorPicker" type="color" value="${safeColor}" aria-label="选择代表色">
          <input id="ocColorHex" data-oc-field="color" type="text" maxlength="7" value="${esc(draft.color)}" aria-label="代表色十六进制值" autocomplete="off" spellcheck="false">
          <span class="oc-color-sample" id="ocColorSample" style="--oc-color:${safeColor};--oc-ink:${ink}">${esc(displayName)}</span>
        </div>
      </div>
      ${deleteArea}`;
  }

  function ocEditorImagesMarkup(draft) {
    const imageEntry = (slot) => ocEditorState.images.get(slot) || null;
    const imageUrl = (slot) => {
      const entry = imageEntry(slot);
      return entry && !entry.removed && entry.url ? entry.url : "";
    };
    const cardUrl = imageUrl("card");
    const introUrl = imageUrl("intro");
    const variantMarkup = draft.variants.map((variant, index) => {
      const slot = ocVariantSlot(variant.id);
      const url = imageUrl(slot);
      const entry = imageEntry(slot);
      return `<div class="oc-variant-edit" data-oc-variant-index="${index}">
        <div class="oc-variant-edit-head">
          <span class="oc-variant-edit-num">${String(index + 1).padStart(2, "0")}</span>
          <input data-oc-variant-label="${index}" type="text" maxlength="24" value="${esc(variant.label)}" placeholder="版本名字，例如 102期" aria-label="第 ${index + 1} 个立绘版本的名称" autocomplete="off">
          <button type="button" data-oc-variant-move="-1" data-oc-variant-index="${index}" aria-label="上移立绘版本" title="上移"${index === 0 ? " disabled" : ""}>↑</button>
          <button type="button" data-oc-variant-move="1" data-oc-variant-index="${index}" aria-label="下移立绘版本" title="下移"${index === draft.variants.length - 1 ? " disabled" : ""}>↓</button>
          ${draft.variants.length > 1 ? `<button class="oc-variant-remove" type="button" data-oc-variant-remove="${index}" aria-label="删除这个立绘版本" title="删除版本">×</button>` : ""}
        </div>
        <div class="oc-variant-edit-body">
          ${ocEditorThumbMarkup("variant", url)}
          <div class="oc-image-actions">
            <button class="oc-image-pick-btn" type="button" data-oc-image-pick="${esc(slot)}">${url ? "更换立绘" : "上传立绘"}</button>
            <button class="oc-image-pick-btn oc-from-commission-btn" type="button" data-oc-image-commission="${esc(slot)}">选取稿件</button>
            ${url ? `<button class="oc-image-remove-btn" type="button" data-oc-image-remove="${esc(slot)}">移除图片</button>` : ""}
            <small>${entry && entry.name ? `当前：${esc(entry.name)}` : "PNG 透明底立绘效果最好，最大 120MB"}</small>
          </div>
        </div>
      </div>`;
    }).join("");
    return `
      <div class="editor-group">
        <h3>成员列表头像</h3>
        <p class="editor-help">显示在 OC 成员卡的固定 79:100 图片区域；没有上传时会自动使用第一张有图片的立绘。支持放大缩小、拖动和旋转取景。</p>
        <div class="oc-image-edit-row">
          ${ocEditorThumbMarkup("card", cardUrl)}
          <div class="oc-image-actions">
            <button class="oc-image-pick-btn" type="button" data-oc-image-pick="card">${cardUrl ? "更换头像" : "上传头像"}</button>
            <button class="oc-image-pick-btn oc-from-commission-btn" type="button" data-oc-image-commission="card">选取稿件</button>
            ${cardUrl ? `<button class="oc-image-crop-btn" type="button" data-oc-image-crop="card" title="固定比例 · 放大缩小 / 拖动 / 旋转">调整取景</button>` : ""}
            ${cardUrl ? `<button class="oc-image-remove-btn" type="button" data-oc-image-remove="card">移除图片</button>` : ""}
            <small>${imageEntry("card") && imageEntry("card").name ? `当前：${esc(imageEntry("card").name)}` : "竖版头像效果最好，最大 120MB"}</small>
          </div>
        </div>
      </div>
      <div class="editor-group">
        <h3>自我介绍图片</h3>
        <p class="editor-help">显示在角色档案右侧的固定 115:56「SELF INTRO」卡片，替换原版的自我介绍动画。支持放大缩小、拖动和旋转取景。</p>
        <div class="oc-image-edit-row">
          ${ocEditorThumbMarkup("intro", introUrl)}
          <div class="oc-image-actions">
            <button class="oc-image-pick-btn" type="button" data-oc-image-pick="intro">${introUrl ? "更换图片" : "上传图片"}</button>
            <button class="oc-image-pick-btn oc-from-commission-btn" type="button" data-oc-image-commission="intro">选取稿件</button>
            ${introUrl ? `<button class="oc-image-crop-btn" type="button" data-oc-image-crop="intro" title="固定比例 · 放大缩小 / 拖动 / 旋转">调整取景</button>` : ""}
            ${introUrl ? `<button class="oc-image-remove-btn" type="button" data-oc-image-remove="intro">移除图片</button>` : ""}
            <small>${imageEntry("intro") && imageEntry("intro").name ? `当前：${esc(imageEntry("intro").name)}` : "建议使用横向图片，显示为圆角卡片"}</small>
          </div>
        </div>
      </div>
      <div class="editor-group">
        <div class="oc-edit-group-head">
          <h3>立绘版本</h3>
          <button class="oc-add-variant-btn" id="ocAddVariantBtn" type="button">＋ 添加立绘版本</button>
        </div>
        <p class="editor-help">这些版本会出现在角色档案右上角的下拉选择里；版本名称和对应立绘都可以自定义，例如「102期」「103期」。</p>
        ${variantMarkup}
      </div>`;
  }

  function ocEditorDetailsMarkup(draft) {
    const rows = draft.details.map((row, index) => `<div class="oc-detail-edit-row" data-oc-detail-index="${index}">
      <input data-oc-detail-field="label" type="text" maxlength="24" value="${esc(row.label)}" placeholder="项目" aria-label="第 ${index + 1} 条情报的项目名" autocomplete="off">
      <input data-oc-detail-field="value" type="text" maxlength="240" value="${esc(row.value)}" placeholder="内容（留空不显示）" aria-label="第 ${index + 1} 条情报的内容" autocomplete="off">
      <button type="button" data-oc-detail-remove="${index}" aria-label="删除第 ${index + 1} 条情报" title="删除这条情报">×</button>
    </div>`).join("");
    return `
      <div class="editor-group">
        <h3>角色情报卡</h3>
        <p class="editor-help">这里的内容显示在角色档案底部的半透明信息卡。项目名和内容都可以自定义；内容留空的项目会保留在编辑草稿里，但不会显示在角色页。</p>
        <div class="oc-detail-edit-list">${rows}</div>
        <button class="oc-add-detail-btn" id="ocAddDetailBtn" type="button">＋ 添加一条情报</button>
      </div>`;
  }

  function renderOcEditor() {
    if (!ocEditorState.open || !ocEditorState.draft) return;
    const body = $("#ocEditorBody");
    const scrollTop = body.scrollTop;
    $("#ocEditorHeading").textContent = ocEditorState.mode === "edit" ? "编辑角色" : "新建角色";
    $$("#ocEditorTabs [data-oc-editor-tab]").forEach((button) => {
      const active = button.dataset.ocEditorTab === ocEditorState.activeTab;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      button.disabled = ocEditorState.saving;
    });
    if (ocEditorState.activeTab === "images") body.innerHTML = ocEditorImagesMarkup(ocEditorState.draft);
    else if (ocEditorState.activeTab === "details") body.innerHTML = ocEditorDetailsMarkup(ocEditorState.draft);
    else body.innerHTML = ocEditorBasicMarkup(ocEditorState.draft);
    body.scrollTop = scrollTop;
    if (ocEditorState.activeTab === "images") paintOcEditorThumbCrops();
    updateOcEditorChrome();
  }

  function updateOcEditorChrome() {
    if (!ocEditorState.open) return;
    const saving = ocEditorState.saving;
    const dirty = ocEditorState.dirty;
    $("#ocEditorSaveBtn").disabled = saving || !dirty;
    $("#ocEditorSaveBtn").textContent = saving ? "正在保存…" : "保存角色";
    $("#ocEditorCancelBtn").disabled = saving;
    $("#ocEditorCloseBtn").disabled = saving;
    $$("#ocEditorTabs [data-oc-editor-tab]").forEach((button) => { button.disabled = saving; });
    const stateText = $("#ocEditorStateText");
    let text = "已保存，没有未保存的修改";
    let stateClass = " is-saved";
    if (saving) { text = "正在保存角色资料…"; stateClass = " is-dirty"; }
    else if (dirty && ocEditorState.mode === "create") { text = "新角色尚未保存"; stateClass = " is-dirty"; }
    else if (dirty) { text = "有未保存的修改"; stateClass = " is-dirty"; }
    stateText.textContent = text;
    stateText.className = "editor-state-text" + stateClass;
    const message = $("#ocEditorMessage");
    const showMessage = !!ocEditorState.error;
    message.textContent = showMessage ? ocEditorState.error : "";
    message.classList.toggle("hidden", !showMessage);
  }

  function ocEditorResetPendingDelete() {
    if (!ocEditorState.pendingDelete) return;
    ocEditorState.pendingDelete = false;
    const button = $("#ocEditorDeleteBtn");
    if (button) {
      button.textContent = "删除这个角色";
      button.classList.remove("is-confirming");
    }
  }

  function markOcEditorDirty() {
    ocEditorState.dirty = true;
    ocEditorState.error = "";
    ocEditorResetPendingDelete();
    updateOcEditorChrome();
  }

  function ocEditorUpdateColorPreview(color) {
    const safe = normalizeOcColor(color);
    const ink = ocReadableInk(safe);
    $$(".oc-edit-preview, #ocColorSample").forEach((element) => {
      element.style.setProperty("--oc-color", safe);
      element.style.setProperty("--oc-ink", ink);
    });
  }

  function ocEditorUpdateNamePreview() {
    const draft = ocEditorState.draft;
    if (!draft) return;
    const name = String(draft.name || "").trim() || "未命名角色";
    const roman = String(draft.roman || "").trim() || "Romanized name";
    $$("[data-oc-preview-name]").forEach((element) => { element.textContent = name; });
    $$("[data-oc-preview-roman]").forEach((element) => { element.textContent = roman; });
    const sample = $("#ocColorSample");
    if (sample) sample.textContent = name;
  }

  function ocEditorSetStagedImageName(slot, name) {
    if (!ocEditorState.draft) return;
    if (slot === "card") ocEditorState.draft.cardImageName = name;
    else if (slot === "intro") ocEditorState.draft.introImageName = name;
    else {
      const variant = ocEditorState.draft.variants.find((item) => ocVariantSlot(item.id) === slot);
      if (variant) variant.imageName = name;
    }
  }

  function handleOcEditorInput(event) {
    if (!ocEditorState.open || ocEditorState.saving || !ocEditorState.draft) return;
    const target = event.target;
    const draft = ocEditorState.draft;
    if (target.id === "ocColorPicker") {
      const color = normalizeOcColor(target.value);
      draft.color = color;
      const hex = $("#ocColorHex");
      if (hex) hex.value = color;
      ocEditorUpdateColorPreview(color);
      markOcEditorDirty();
      return;
    }
    if (target.matches("[data-oc-field]")) {
      const field = target.dataset.ocField;
      if (field === "color") {
        draft.color = String(target.value || "").trim().toLowerCase();
        const normalized = normalizeOcColor(draft.color, "#e2a071");
        if (/^#[0-9a-f]{6}$/.test(draft.color)) {
          const picker = $("#ocColorPicker");
          if (picker) picker.value = normalized;
        }
        ocEditorUpdateColorPreview(normalized);
      } else if (field === "name" || field === "roman") {
        draft[field] = target.value;
        ocEditorUpdateNamePreview();
      }
      markOcEditorDirty();
      return;
    }
    if (target.matches("[data-oc-variant-label]")) {
      const variant = draft.variants[Number(target.dataset.ocVariantLabel)];
      if (!variant) return;
      variant.label = target.value;
      markOcEditorDirty();
      return;
    }
    if (target.matches("[data-oc-detail-field]")) {
      const rowElement = target.closest("[data-oc-detail-index]");
      const row = rowElement ? draft.details[Number(rowElement.dataset.ocDetailIndex)] : null;
      if (!row) return;
      row[target.dataset.ocDetailField] = target.value;
      markOcEditorDirty();
    }
  }

  function ocEditorRemoveImage(slot) {
    if (!ocEditorState.draft || !slot) return;
    const entry = ocEditorState.images.get(slot);
    if (entry && entry.owned && entry.url) {
      try { URL.revokeObjectURL(entry.url); } catch (e) {}
    }
    ocEditorState.images.set(slot, { file: null, name: "", url: "", owned: false, removed: true });
    ocEditorSetStagedImageName(slot, "");
    markOcEditorDirty();
    renderOcEditor();
  }

  function setOcEditorImage(slot, file) {
    if (!ocEditorState.open || !ocEditorState.draft || !slot || !file) return;
    const isImage = String(file.type || "").startsWith("image/") || /\.(png|jpe?g|webp|gif|avif|bmp)$/i.test(file.name || "");
    if (!isImage) { toast("请选择图片文件（PNG、JPG、WebP、GIF 或 AVIF）。"); return; }
    if (file.size > OC_IMAGE_MAX_BYTES) { toast("图片太大了，请控制在 120MB 以内。"); return; }
    if (slot.startsWith("variant:")) {
      const variantId = slot.slice("variant:".length);
      if (!ocEditorState.draft.variants.some((variant) => variant.id === variantId)) { toast("这个立绘版本已经不存在。"); return; }
    }
    const old = ocEditorState.images.get(slot);
    if (old && old.owned && old.url) {
      try { URL.revokeObjectURL(old.url); } catch (e) {}
    }
    const url = URL.createObjectURL(file);
    ocEditorState.images.set(slot, { file, name: file.name || "图片", url, owned: true, removed: false });
    ocEditorSetStagedImageName(slot, file.name || "图片");
    markOcEditorDirty();
    renderOcEditor();
    if (slot === "card" || slot === "intro") openCropLayer(slot === "card" ? "oc-card" : "oc-intro", true);
  }

  function handleOcImageFileChange(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (file && ocEditorState.targetSlot) setOcEditorImage(ocEditorState.targetSlot, file);
  }

  function handleOcEditorBodyClick(event) {
    if (!ocEditorState.open || ocEditorState.saving || !ocEditorState.draft) return;
    const target = event.target;
    const fromCommission = target.closest("[data-oc-image-commission]");
    if (fromCommission) {
      const slot = fromCommission.dataset.ocImageCommission || "";
      openCommissionPicker((file) => { ocEditorState.targetSlot = slot; setOcEditorImage(slot, file); });
      return;
    }
    const pick = target.closest("[data-oc-image-pick]");
    if (pick) {
      ocEditorState.targetSlot = pick.dataset.ocImagePick || "";
      const input = $("#ocImageFileInput");
      input.value = "";
      input.click();
      return;
    }
    const cropImage = target.closest("[data-oc-image-crop]");
    if (cropImage) {
      const slot = cropImage.dataset.ocImageCrop === "intro" ? "intro" : "card";
      const entry = ocEditorState.images.get(slot);
      if (entry && entry.url && !entry.removed) openCropLayer(slot === "card" ? "oc-card" : "oc-intro");
      return;
    }
    const removeImage = target.closest("[data-oc-image-remove]");
    if (removeImage) { ocEditorRemoveImage(removeImage.dataset.ocImageRemove); return; }
    if (target.closest("#ocAddVariantBtn")) {
      if (ocEditorState.draft.variants.length >= 12) { toast("最多设置 12 个立绘版本。"); return; }
      const used = new Set(ocEditorState.draft.variants.map((variant) => variant.label.trim().toLowerCase()));
      let number = ocEditorState.draft.variants.length + 1;
      while (used.has(`立绘${number}`.toLowerCase())) number++;
      ocEditorState.draft.variants.push({ id: newOcVariantId(), label: `立绘${number}`, imageName: "", layout: defaultOcArtLayout() });
      markOcEditorDirty();
      renderOcEditor();
      const cards = $$(".oc-variant-edit");
      if (cards.length) cards[cards.length - 1].scrollIntoView({ block: "nearest" });
      return;
    }
    const moveVariant = target.closest("[data-oc-variant-move]");
    if (moveVariant) {
      const index = Number(moveVariant.dataset.ocVariantIndex);
      const to = index + Number(moveVariant.dataset.ocVariantMove);
      const variants = ocEditorState.draft.variants;
      if (index < 0 || index >= variants.length || to < 0 || to >= variants.length) return;
      const moved = variants.splice(index, 1)[0];
      variants.splice(to, 0, moved);
      markOcEditorDirty();
      renderOcEditor();
      return;
    }
    const removeVariant = target.closest("[data-oc-variant-remove]");
    if (removeVariant) {
      const variants = ocEditorState.draft.variants;
      const index = Number(removeVariant.dataset.ocVariantRemove);
      if (variants.length <= 1 || index < 0 || index >= variants.length) return;
      const removed = variants.splice(index, 1)[0];
      const slot = ocVariantSlot(removed.id);
      const entry = ocEditorState.images.get(slot);
      if (entry && entry.owned && entry.url) {
        try { URL.revokeObjectURL(entry.url); } catch (e) {}
      }
      ocEditorState.images.delete(slot);
      markOcEditorDirty();
      renderOcEditor();
      return;
    }
    if (target.closest("#ocAddDetailBtn")) {
      if (ocEditorState.draft.details.length >= 24) { toast("最多设置 24 条角色情报。"); return; }
      ocEditorState.draft.details.push({ label: "", value: "" });
      markOcEditorDirty();
      renderOcEditor();
      const rows = $$(".oc-detail-edit-row");
      if (rows.length) rows[rows.length - 1].scrollIntoView({ block: "nearest" });
      return;
    }
    const removeDetail = target.closest("[data-oc-detail-remove]");
    if (removeDetail) {
      const index = Number(removeDetail.dataset.ocDetailRemove);
      if (index < 0 || index >= ocEditorState.draft.details.length) return;
      ocEditorState.draft.details.splice(index, 1);
      markOcEditorDirty();
      renderOcEditor();
      return;
    }
    if (target.closest("[data-oc-editor-delete]")) { handleOcDelete(); }
  }

  function buildOcEditorCandidate(draft) {
    const name = String(draft.name || "").trim();
    if (!name) return { error: "请填写角色名字。" };
    if (Array.from(name).length > 40) return { error: "角色名字最多 40 个字。" };
    const roman = String(draft.roman || "").trim();
    if (Array.from(roman).length > 80) return { error: "罗马音最多 80 个字符。" };
    const color = String(draft.color || "").trim().toLowerCase();
    if (!/^#[0-9a-f]{6}$/.test(color)) return { error: "代表色请填写 #RRGGBB 格式，例如 #E2A071。" };
    if (!draft.variants.length) return { error: "至少需要保留一个立绘版本。" };
    const variants = [];
    const labels = new Set();
    for (let index = 0; index < draft.variants.length; index++) {
      const variant = draft.variants[index];
      const label = String(variant.label || "").trim();
      if (!label) return { error: `第 ${index + 1} 个立绘版本缺少名字。` };
      if (Array.from(label).length > 24) return { error: `第 ${index + 1} 个立绘版本名字最多 24 个字。` };
      const labelKey = label.toLowerCase();
      if (labels.has(labelKey)) return { error: `立绘版本名字「${label}」重复了，请换一个。` };
      labels.add(labelKey);
      variants.push({ id: variant.id, label, imageName: String(variant.imageName || ""), layout: normalizeOcArtLayout(variant.layout) });
    }
    const details = [];
    for (let index = 0; index < draft.details.length; index++) {
      const row = draft.details[index];
      const label = String(row.label || "").trim();
      const value = String(row.value || "").trim();
      if (!label && !value) continue;
      if (!label) return { error: `第 ${index + 1} 条角色情报缺少项目名。` };
      if (Array.from(label).length > 24) return { error: `第 ${index + 1} 条角色情报的项目名最多 24 个字。` };
      if (Array.from(value).length > 240) return { error: `「${label}」的内容最多 240 个字。` };
      details.push({ label, value });
    }
    const previousProfile = ocProfiles.find((profile) => profile.id === draft.id);
    const selectedVariantId = previousProfile && variants.some((variant) => variant.id === previousProfile.selectedVariantId)
      ? previousProfile.selectedVariantId
      : variants[0].id;
    return {
      profile: {
        id: draft.id,
        name,
        roman,
        color,
        cardImageName: String(draft.cardImageName || ""),
        introImageName: String(draft.introImageName || ""),
        cardCrop: normalizeOcCrop(draft.cardCrop),
        introCrop: normalizeOcCrop(draft.introCrop),
        details,
        variants,
        selectedVariantId,
      },
    };
  }

  async function saveOcEditor() {
    if (!ocEditorState.open || ocEditorState.saving || !ocEditorState.dirty) return;
    const built = buildOcEditorCandidate(ocEditorState.draft);
    if (built.error) {
      ocEditorState.error = built.error;
      updateOcEditorChrome();
      toast("请检查：" + built.error);
      return;
    }
    const candidate = built.profile;
    const mode = ocEditorState.mode;
    const originalId = ocEditorState.originalId;
    const originalSlots = new Set(ocEditorState.originalSlots);
    const images = new Map(ocEditorState.images);
    ocEditorState.saving = true;
    ocEditorState.error = "";
    updateOcEditorChrome();
    try {
      const currentSlots = ocProfileSlots(candidate);
      for (const slot of currentSlots) {
        const key = ocImageKey(candidate.id, slot);
        const entry = images.get(slot);
        if (entry && entry.file) {
          await mediaPut(key, { blob: entry.file, name: entry.name || "图片", type: entry.file.type });
          const old = ocImageUrls.get(key);
          if (old) { try { URL.revokeObjectURL(old); } catch (e) {} }
          ocImageUrls.set(key, URL.createObjectURL(entry.file));
        } else if (entry && entry.removed) {
          await mediaDelete(key);
          const old = ocImageUrls.get(key);
          if (old) { try { URL.revokeObjectURL(old); } catch (e) {} ocImageUrls.delete(key); }
        }
      }
      for (const slot of originalSlots) {
        if (currentSlots.includes(slot)) continue;
        const key = ocImageKey(candidate.id, slot);
        await mediaDelete(key);
        const old = ocImageUrls.get(key);
        if (old) { try { URL.revokeObjectURL(old); } catch (e) {} ocImageUrls.delete(key); }
      }
      if (mode === "create") ocProfiles.push(candidate);
      else {
        const index = ocProfiles.findIndex((profile) => profile.id === originalId);
        if (index < 0) throw Error("要编辑的角色已经不存在。");
        ocProfiles[index] = candidate;
      }
      persistOcProfiles();
      ocEditorState.saving = false;
      ocEditorState.dirty = false;
      const wasCreate = mode === "create";
      closeOcEditorImmediately();
      if (state.ocId && state.ocId === candidate.id) renderOcDetail();
      else if (state.section === "oc") renderOcMembers();
      toast(wasCreate ? "新角色已保存。" : "角色资料已保存。");
    } catch (error) {
      ocEditorState.saving = false;
      ocEditorState.error = "保存失败：" + (error && error.message ? error.message : String(error));
      updateOcEditorChrome();
      toast(ocEditorState.error);
    }
  }

  async function handleOcDelete() {
    if (ocEditorState.mode !== "edit" || ocEditorState.saving || !ocEditorState.open) return;
    if (!ocEditorState.pendingDelete) {
      ocEditorState.pendingDelete = true;
      const button = $("#ocEditorDeleteBtn");
      if (button) {
        button.textContent = "再点一次确认删除";
        button.classList.add("is-confirming");
      }
      return;
    }
    const id = ocEditorState.originalId;
    const slots = Array.from(ocEditorState.originalSlots);
    ocEditorState.saving = true;
    ocEditorState.error = "";
    updateOcEditorChrome();
    try {
      for (const slot of slots) {
        const key = ocImageKey(id, slot);
        await mediaDelete(key);
        const old = ocImageUrls.get(key);
        if (old) { try { URL.revokeObjectURL(old); } catch (e) {} ocImageUrls.delete(key); }
      }
      ocProfiles = ocProfiles.filter((profile) => profile.id !== id);
      persistOcProfiles();
      ocEditorState.saving = false;
      const wasDetail = state.ocId === id;
      closeOcEditorImmediately();
      if (wasDetail) {
        state.ocId = null;
        state.ocVariantId = null;
        $("#ocDetailView").classList.add("hidden");
        $("#sectionView").classList.remove("hidden");
      }
      if (state.section === "oc") {
        document.title = `${C.sections.oc.title || "OC 展示"}｜${C.site.name}`;
        renderOcMembers();
        if (wasDetail) $("#content").scrollTop = state.ocListScrollTop || 0;
      }
      toast("角色已删除。");
    } catch (error) {
      ocEditorState.saving = false;
      ocEditorState.error = "删除失败：" + (error && error.message ? error.message : String(error));
      updateOcEditorChrome();
      toast(ocEditorState.error);
    }
  }

  function newMusicId() {
    return (window.crypto && typeof window.crypto.randomUUID === "function")
      ? window.crypto.randomUUID()
      : `music-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function musicTitleFromFile(name) {
    return String(name || "未命名音乐").replace(/\.[^.]+$/, "").replace(/_+/g, " ").trim().slice(0, 120) || "未命名音乐";
  }

  function musicIsAudioFile(file) {
    return !!file && (String(file.type || "").toLowerCase().startsWith("audio/") || /\.(mp3|wav|ogg|m4a|flac|aac|opus|wma)$/i.test(file.name || ""));
  }

  function musicTrackById(id) {
    return musicTracks.find((track) => track.id === id) || null;
  }

  function persistMusicMeta() {
    try {
      const uploaded = musicTracks.filter((track) => !track.builtin).map((track) => ({
        id: track.id,
        title: track.title,
        category: track.category || "LOCAL / 本地音乐",
        fileName: track.fileName || "",
        createdAt: track.createdAt || 0,
      }));
      localStorage.setItem(MUSIC_KEY, JSON.stringify(uploaded));
    } catch (e) {}
  }

  function persistMusicState() {
    try {
      localStorage.setItem(MUSIC_STATE_KEY, JSON.stringify({
        currentId: musicState.currentId,
        favorites: musicState.favorites,
        volume: musicState.volume,
        repeat: musicState.repeat,
        repeatChosen: musicState.repeatChosen,
        wantsPlay: musicState.wantsPlay,
        autoSeason: musicState.autoSeason,
      }));
    } catch (e) {}
  }

  function musicArtCss(seed) {
    const palettes = [
      ["#f2a6c0", "#ffd7e7", "#fff0c8"],
      ["#a98ae8", "#d9c3f5", "#fce0f3"],
      ["#6bc8a5", "#b5ebcf", "#f4f6b3"],
      ["#95bd68", "#d9e8a4", "#f0f7c8"],
      ["#eeae62", "#f8dba0", "#ffe8b8"],
      ["#e58173", "#f2ad94", "#ffd8ae"],
      ["#6fbce1", "#a4dff0", "#e5f8ff"],
      ["#7c77c8", "#b6a2ea", "#e4d6ff"],
    ];
    let hash = 0;
    for (const ch of String(seed || "")) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    const palette = palettes[hash % palettes.length];
    return `radial-gradient(circle at 72% 25%, ${palette[2]} 0 16%, transparent 17%), linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 100%)`;
  }

  function formatMusicTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const whole = Math.floor(seconds);
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
  }

  function updateMusicTabs() {
    $$("[data-music-filter]").forEach((button) => {
      const selected = button.dataset.musicFilter === musicFilter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
  }

  function musicSeasonKey(date = new Date()) {
    const month = date.getMonth() + 1;
    const season = month >= 3 && month <= 5 ? "春"
      : month >= 6 && month <= 8 ? "夏"
        : month >= 9 && month <= 11 ? "秋" : "冬";
    const hour = date.getHours();
    return `${season}·${hour >= 6 && hour < 18 ? "昼" : "夜"}`;
  }

  function seasonalMusicTrack(date = new Date()) {
    const key = musicSeasonKey(date).replace(/\s+/g, "");
    return musicTracks.find((track) => String(track.category || "").replace(/\s+/g, "") === key) || null;
  }

  function updateMusicAutoButton() {
    const button = $("#musicAutoBtn");
    if (!button) return;
    button.classList.toggle("is-active", musicState.autoSeason);
    button.setAttribute("aria-pressed", String(musicState.autoSeason));
    button.textContent = musicState.autoSeason ? "季节·昼夜" : "手动选曲";
    button.title = musicState.autoSeason
      ? `按本地季节和昼夜自动选曲（当前 ${musicSeasonKey()}）`
      : "当前手动选曲；点一下恢复按季节·昼夜自动选曲";
  }

  function renderMusicList() {
    const list = $("#musicList");
    const scrollTop = list.scrollTop;
    const visible = musicFilter === "favorites"
      ? musicTracks.filter((track) => musicState.favorites.includes(track.id))
      : musicTracks;
    if (!visible.length) {
      const favoritesEmpty = musicFilter === "favorites" && musicTracks.length > 0;
      list.innerHTML = `<div class="music-empty">
        <div class="music-empty-icon" aria-hidden="true">♪</div>
        <strong>${favoritesEmpty ? "还没有收藏音乐" : "还没有音乐"}</strong>
        <p>${favoritesEmpty ? "点歌曲右侧的 ☆，就能把喜欢的音乐收进这里。" : "点「＋ 添加音乐」选择本地音频文件，可以一次选多首。文件只保存在本浏览器，不会上传网络。"}</p>
        ${favoritesEmpty ? "" : '<button type="button" data-music-add>选择本地音乐</button>'}
      </div>`;
      return;
    }
    list.innerHTML = visible.map((track) => {
      const fav = musicState.favorites.includes(track.id);
      const editable = !track.builtin && !READ_ONLY_SHARE;
      if (editable && musicRenameId === track.id) {
        return `<div class="music-row is-renaming${musicState.currentId === track.id ? " is-current" : ""}" data-music-row="${esc(track.id)}">
          <form class="music-rename-form" data-music-rename-form="${esc(track.id)}">
            <input type="text" data-music-rename-input="${esc(track.id)}" maxlength="120" value="${esc(track.title)}" placeholder="输入新的音乐名称" aria-label="重命名 ${esc(track.title)}" autocomplete="off">
            <button type="submit">保存</button>
            <button type="button" data-music-rename-cancel="${esc(track.id)}">取消</button>
          </form>
        </div>`;
      }
      return `<div class="music-row${musicState.currentId === track.id ? " is-current" : ""}" data-music-row="${esc(track.id)}">
        <button class="music-row-main" type="button" data-music-play="${esc(track.id)}">
          <span class="music-art" style="background:${musicArtCss(track.id + track.title)}" aria-hidden="true">♪</span>
          <span class="music-row-copy">
            <small class="music-row-cat">${esc(track.category || "LOCAL / 本地音乐")}</small>
            <strong class="music-row-title">${esc(track.title)}</strong>
          </span>
        </button>
        ${editable ? `<button class="music-row-tool" type="button" data-music-rename="${esc(track.id)}" title="重命名这首音乐" aria-label="重命名：${esc(track.title)}">改名</button><button class="music-row-tool music-delete-btn${musicDeleteConfirmId === track.id ? " is-confirming" : ""}" type="button" data-music-delete="${esc(track.id)}" title="删除这首自定义音乐" aria-label="删除：${esc(track.title)}">${musicDeleteConfirmId === track.id ? "确认" : "删除"}</button>` : ""}
        <button class="music-fav-btn${fav ? " is-fav" : ""}" type="button" data-music-fav="${esc(track.id)}" aria-label="${fav ? "取消收藏" : "收藏"}：${esc(track.title)}" aria-pressed="${fav}">${fav ? "★" : "☆"}</button>
      </div>`;
    }).join("");
    list.scrollTop = scrollTop;
  }

  function shouldLoopCurrentMusic() {
    return musicState.repeat === "one" || (musicState.autoSeason && !musicState.repeatChosen);
  }

  function updateMusicPlayButton() {
    const audio = $("#musicAudio");
    audio.loop = shouldLoopCurrentMusic();
    const playing = !!musicTrackById(musicState.currentId) && !audio.paused && !audio.ended;
    $("#musicPlayBtn").textContent = playing ? "⏸" : "▶";
    $("#musicPlayBtn").setAttribute("aria-label", playing ? "暂停" : "播放");
    $("#musicBtn").classList.toggle("is-playing", playing);
  }

  function updateMusicProgress() {
    const audio = $("#musicAudio");
    const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
    const current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    $("#musicCurrentTime").textContent = formatMusicTime(current);
    $("#musicDuration").textContent = formatMusicTime(duration);
    if (document.activeElement !== $("#musicSeek")) {
      $("#musicSeek").value = duration ? Math.min(1000, Math.round(current / duration * 1000)) : 0;
    }
  }

  function updateMusicDock() {
    const track = musicTrackById(musicState.currentId);
    const hasTrack = !!track;
    const art = $("#musicNowArt");
    if (hasTrack) {
      art.style.background = musicArtCss(track.id + track.title);
      art.textContent = "♪";
      $("#musicNowCategory").textContent = track.category || "LOCAL / 本地音乐";
      $("#musicNowTitle").textContent = track.title;
    } else {
      art.style.background = "linear-gradient(135deg, #c8d4e8, #edf1f8)";
      art.textContent = "♪";
      $("#musicNowCategory").textContent = "LOCAL BGM";
      $("#musicNowTitle").textContent = "还没有音乐";
    }
    ["#musicNowFav", "#musicSeek", "#musicPrevBtn", "#musicPlayBtn", "#musicNextBtn", "#musicRepeatBtn"].forEach((selector) => {
      $(selector).disabled = !hasTrack;
    });
    const fav = hasTrack && musicState.favorites.includes(track.id);
    $("#musicNowFav").textContent = fav ? "★" : "☆";
    $("#musicNowFav").classList.toggle("is-fav", fav);
    $("#musicNowFav").setAttribute("aria-pressed", String(fav));
    $("#musicNowFav").setAttribute("aria-label", fav ? "取消收藏当前音乐" : "收藏当前音乐");
    $("#musicRepeatBtn").dataset.mode = musicState.repeat;
    const repeatLabel = musicState.repeat === "one" ? "单曲循环" : "列表循环";
    $("#musicRepeatBtn").setAttribute("aria-label", `循环模式：${repeatLabel}`);
    $("#musicRepeatBtn").title = repeatLabel;
    $("#musicVolume").value = musicState.volume;
    $("#musicAudio").volume = musicState.volume / 100;
    updateMusicAutoButton();
    updateMusicPlayButton();
    updateMusicProgress();
  }

  function setMusicFilter(filter) {
    musicFilter = filter === "favorites" ? "favorites" : "all";
    updateMusicTabs();
    renderMusicList();
  }

  function toggleMusicFavorite(id) {
    const track = musicTrackById(id);
    if (!track) return;
    const index = musicState.favorites.indexOf(id);
    if (index >= 0) musicState.favorites.splice(index, 1);
    else musicState.favorites.push(id);
    persistMusicState();
    renderMusicList();
    updateMusicDock();
  }

  function setMusicVolume(percent) {
    const value = Math.max(0, Math.min(100, Number(percent)));
    musicState.volume = Number.isFinite(value) ? value : 65;
    $("#musicAudio").volume = musicState.volume / 100;
    persistMusicState();
  }

  async function loadBuiltinMusic() {
    try {
      const response = await fetch("assets/bgm/manifest.json", { cache: "no-store" });
      if (!response.ok) return [];
      const rows = await response.json();
      if (!Array.isArray(rows)) return [];
      return rows
        .filter((row) => row && row.id && row.src)
        .map((row) => ({
          id: String(row.id),
          title: String(row.title || ""),
          category: String(row.category || "Link! Like! BGM"),
          fileName: "",
          createdAt: 0,
          order: Number(row.order) || 0,
          durationMs: Number(row.durationMs) || 0,
          url: String(row.src),
          builtin: true,
        }))
        .sort((a, b) => a.order - b.order);
    } catch (e) {
      return [];
    }
  }

  async function restoreMusic() {
    let metas = [];
    try { metas = JSON.parse(localStorage.getItem(MUSIC_KEY) || "[]"); } catch (e) {}
    if (!Array.isArray(metas)) metas = [];
    const builtinTracks = await loadBuiltinMusic();
    const uploadedTracks = [];
    for (const meta of metas) {
      if (!meta || !meta.id) continue;
      try {
        const guest = guestMedia(`music:${meta.id}`);
        const record = guest ? null : await mediaGet(`music:${meta.id}`);
        if (guest || (record && record.blob)) {
          uploadedTracks.push({
            id: String(meta.id),
            title: String(meta.title || musicTitleFromFile(meta.fileName || "")),
            category: String(meta.category || "LOCAL / 本地音乐"),
            fileName: String(meta.fileName || ""),
            createdAt: Number(meta.createdAt) || 0,
            url: guest ? guest.url : URL.createObjectURL(record.blob),
          });
        }
      } catch (e) {}
    }
    musicTracks = [...builtinTracks, ...uploadedTracks];
    const ids = new Set(musicTracks.map((track) => track.id));
    musicState.favorites = musicState.favorites.filter((id) => ids.has(id));
    const hadValidCurrent = !!musicState.currentId && ids.has(musicState.currentId);
    if (musicTracks.length) {
      const seasonal = seasonalMusicTrack();
      if (seasonal) {
        musicState.currentId = seasonal.id;
        musicState.autoSeason = true;
        if (!hadValidCurrent || READ_ONLY_SHARE) musicState.wantsPlay = true;
      } else if (!hadValidCurrent) {
        musicState.currentId = musicTracks[0].id;
        musicState.wantsPlay = true;
      }
    } else {
      musicState.currentId = "";
      musicState.wantsPlay = false;
    }
    const audio = $("#musicAudio");
    const current = musicTrackById(musicState.currentId);
    if (current) {
      audio.src = current.url;
      audio.dataset.trackId = current.id;
    } else {
      audio.removeAttribute("src");
      audio.removeAttribute("data-track-id");
    }
    audio.volume = musicState.volume / 100;
    persistMusicState();
    updateMusicTabs();
    renderMusicList();
    updateMusicDock();
    if (current && musicState.wantsPlay) attemptMusicAutoplay();
  }

  function armMusicAutoplay() {
    if (musicAutoplayArmed) return;
    musicAutoplayArmed = true;
    const resume = () => {
      musicAutoplayArmed = false;
      document.removeEventListener("pointerdown", resume, true);
      document.removeEventListener("keydown", resume, true);
      document.removeEventListener("click", resume, true);
      if (musicState.wantsPlay && musicState.currentId) {
        const audio = $("#musicAudio");
        if (audio.paused) audio.play().catch(() => {});
      }
    };
    document.addEventListener("pointerdown", resume, true);
    document.addEventListener("keydown", resume, true);
    document.addEventListener("click", resume, true);
  }

  function attemptMusicAutoplay() {
    if (!musicState.wantsPlay || !musicState.currentId) return;
    const audio = $("#musicAudio");
    if (!audio.src) return;
    audio.play().catch(() => armMusicAutoplay());
  }

  function selectMusicTrack(id, autoplay = true) {
    const track = musicTrackById(id);
    if (!track) return;
    const audio = $("#musicAudio");
    const same = audio.dataset.trackId === id;
    musicState.currentId = id;
    if (!same) {
      audio.src = track.url;
      audio.dataset.trackId = id;
      audio.load();
    }
    audio.volume = musicState.volume / 100;
    if (autoplay) {
      musicState.wantsPlay = true;
      if (same && audio.ended) audio.currentTime = 0;
      const promise = audio.play();
      if (promise && promise.catch) promise.catch(() => armMusicAutoplay());
    }
    persistMusicState();
    renderMusicList();
    updateMusicDock();
  }

  function toggleMusicPlayback() {
    const audio = $("#musicAudio");
    if (!musicState.currentId) {
      if (!musicTracks.length) { toast("还没有音乐，先点「＋ 添加音乐」选择本地音频。"); return; }
      selectMusicTrack(musicTracks[0].id, true);
      return;
    }
    if (audio.paused) {
      musicState.wantsPlay = true;
      if (audio.ended) audio.currentTime = 0;
      audio.play().catch(() => armMusicAutoplay());
    } else {
      musicState.wantsPlay = false;
      audio.pause();
    }
    persistMusicState();
    updateMusicPlayButton();
  }

  function moveMusic(direction, manual = true) {
    if (!musicTracks.length) return;
    if (manual) musicState.autoSeason = false;
    let index = musicTracks.findIndex((track) => track.id === musicState.currentId);
    if (index < 0) index = 0;
    else index = (index + direction + musicTracks.length) % musicTracks.length;
    const target = musicTracks[index];
    if (target.id === musicState.currentId) {
      const audio = $("#musicAudio");
      audio.currentTime = 0;
    }
    selectMusicTrack(target.id, true);
  }

  function handleMusicEnded() {
    const audio = $("#musicAudio");
    if (!musicTracks.length) return;
    if (shouldLoopCurrentMusic()) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
      return;
    }
    moveMusic(1, false);
  }

  async function addMusicFiles(fileList) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能添加音乐。"); return; }
    const files = Array.from(fileList || []);
    const added = [];
    let skipped = 0;
    for (const file of files) {
      if (!musicIsAudioFile(file) || file.size > 80 * 1024 * 1024) { skipped += 1; continue; }
      try {
        const id = newMusicId();
        await mediaPut(`music:${id}`, { blob: file, name: file.name, type: file.type });
        added.push({
          id,
          title: musicTitleFromFile(file.name),
          category: "LOCAL / 本地音乐",
          fileName: file.name,
          createdAt: Date.now(),
          url: URL.createObjectURL(file),
        });
      } catch (e) {
        skipped += 1;
      }
    }
    if (added.length) {
      const hadCurrent = !!musicTrackById(musicState.currentId);
      musicTracks.push(...added);
      persistMusicMeta();
      musicFilter = "all";
      updateMusicTabs();
      if (!hadCurrent) {
        musicState.currentId = added[0].id;
        selectMusicTrack(added[0].id, true);
      } else {
        renderMusicList();
        updateMusicDock();
      }
      toast(`已添加 ${added.length} 首音乐。`);
    }
    if (skipped) toast(`已忽略 ${skipped} 个不支持或超过 80MB 的文件。`);
  }

  function beginMusicRename(id) {
    const track = musicTrackById(id);
    if (!track || track.builtin || READ_ONLY_SHARE) return;
    musicRenameId = id;
    musicDeleteConfirmId = "";
    renderMusicList();
    setTimeout(() => {
      const input = $(`[data-music-rename-input="${CSS.escape(id)}"]`);
      if (input) { input.focus(); input.select(); }
    }, 30);
  }

  function cancelMusicRename() {
    if (!musicRenameId) return;
    musicRenameId = "";
    renderMusicList();
  }

  function renameUploadedMusic(id, rawTitle) {
    const track = musicTrackById(id);
    if (!track || track.builtin || READ_ONLY_SHARE) return;
    const title = String(rawTitle || "").trim().replace(/\s+/g, " ").slice(0, 120);
    if (!title) { toast("音乐名称不能为空。"); return; }
    track.title = title;
    musicRenameId = "";
    persistMusicMeta();
    renderMusicList();
    updateMusicDock();
    toast("音乐已重命名。");
  }

  async function deleteUploadedMusic(id) {
    if (READ_ONLY_SHARE) return;
    const track = musicTrackById(id);
    if (!track || track.builtin) return;
    if (musicDeleteConfirmId !== id) {
      musicDeleteConfirmId = id;
      musicRenameId = "";
      renderMusicList();
      toast(`再点一次确认删除「${track.title}」。`);
      return;
    }
    const index = musicTracks.findIndex((item) => item.id === id);
    if (index < 0) return;
    const wasCurrent = musicState.currentId === id;
    try { await mediaDelete(`music:${id}`); } catch (e) {}
    if (wasCurrent) {
      const audio = $("#musicAudio");
      audio.pause();
      audio.removeAttribute("src");
      audio.removeAttribute("data-track-id");
      try { audio.load(); } catch (e) {}
      musicState.currentId = "";
      musicState.wantsPlay = false;
    }
    if (track.url && track.url.startsWith("blob:")) { try { URL.revokeObjectURL(track.url); } catch (e) {} }
    musicTracks.splice(index, 1);
    musicState.favorites = musicState.favorites.filter((favId) => favId !== id);
    musicRenameId = "";
    musicDeleteConfirmId = "";
    persistMusicMeta();
    if (wasCurrent && musicTracks.length) {
      selectMusicTrack(musicTracks[Math.min(index, musicTracks.length - 1)].id, false);
    } else {
      persistMusicState();
      renderMusicList();
      updateMusicDock();
    }
    updateMusicTabs();
    toast("已删除自定义音乐。");
  }

  function openMusicPlayer() {
    closeLayers();
    musicRenameId = "";
    musicDeleteConfirmId = "";
    renderMusicList();
    updateMusicTabs();
    updateMusicDock();
    $("#musicLayer").classList.remove("hidden");
  }

  function closeMusicPlayer() {
    $("#musicLayer").classList.add("hidden");
  }

  function stopWallpaperVideo() {
    const video = $("#wallpaperVideo");
    const layer = $("#wallpaperVideoLayer");
    if (!video || !layer || layer.classList.contains("hidden")) return;
    video.pause();
    video.removeAttribute("src");
    video.load();
    layer.classList.add("hidden");
    layer.style.transform = "none";
    layer.style.transformOrigin = "center center";
  }

  function isOcCropTarget(id) {
    return id === "oc-card" || id === "oc-intro";
  }

  function ocCropSlot(id) {
    return id === "oc-intro" ? "intro" : "card";
  }

  function ocCropField(id) {
    return id === "oc-intro" ? "introCrop" : "cardCrop";
  }

  function cropDefaultFor(id) {
    return isOcCropTarget(id)
      ? defaultOcCrop()
      : { zoom: String(id).startsWith("novel-hero:") ? 100 : CROP_DEFAULT_ZOOM, x: 50, y: 50, rotation: 0 };
  }

  function cropFor(id) {
    if (isOcCropTarget(id)) {
      return normalizeOcCrop(ocEditorState.draft && ocEditorState.draft[ocCropField(id)]);
    }
    const raw = (settings.wallpaperCrops && settings.wallpaperCrops[id]) || {};
    const number = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
    const defaultZoom = String(id).startsWith("novel-hero:") ? 100 : CROP_DEFAULT_ZOOM;
    return {
      zoom: Math.max(CROP_MIN_ZOOM, Math.min(CROP_MAX_ZOOM, number(raw.zoom, defaultZoom))),
      x: Math.max(0, Math.min(100, number(raw.x, 50))),
      y: Math.max(0, Math.min(100, number(raw.y, 50))),
      rotation: normalizedCropRotation(raw.rotation),
    };
  }

  function normalizedCropRotation(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return 0;
    return Math.max(-CROP_ROTATION_LIMIT, Math.min(CROP_ROTATION_LIMIT, Math.round(number)));
  }

  function loadImageSize(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
      image.onerror = () => reject(Error("image size load failed"));
      image.src = url;
    });
  }

  function loadVideoSize(url) {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.muted = true;
      video.onloadedmetadata = () => resolve({ width: video.videoWidth, height: video.videoHeight });
      video.onerror = () => reject(Error("video size load failed"));
      video.src = url;
    });
  }

  async function getWallpaperSourceSize(id) {
    if (id.startsWith("novel-hero:")) {
      if (!novelHeroCropContext || novelHeroCropContext.id !== id) return null;
      try { return await loadImageSize(novelHeroCropContext.url); } catch (e) { return null; }
    }
    if (id.startsWith("theme:wallpaper:")) {
      const asset = themeAssetFor(id);
      if (!asset) return null;
      const key = `theme-asset:${asset.url}`;
      if (sourceSizeCache.has(key)) return sourceSizeCache.get(key);
      try {
        const size = asset.kind === "video" ? await loadVideoSize(asset.url) : await loadImageSize(asset.url);
        sourceSizeCache.set(key, size);
        return size;
      } catch (e) {
        return null;
      }
    }
    if (id === "asset-crop") {
      if (!pendingAssetCrop || !pendingAssetCrop.url) return null;
      try { return await loadImageSize(pendingAssetCrop.url); } catch (e) { return null; }
    }
    if (id === "custom") {
      if (!customWallpaperUrl || !customWallpaper) return null;
      const key = `custom:${customWallpaperUrl}`;
      if (sourceSizeCache.has(key)) return sourceSizeCache.get(key);
      const size = customWallpaper.kind === "video" ? await loadVideoSize(customWallpaperUrl) : await loadImageSize(customWallpaperUrl);
      sourceSizeCache.set(key, size);
      return size;
    }
    if (id === "wallpaper-engine") {
      const captured = wallpaperEngineInfo && wallpaperEngineInfo.captured;
      if (captured && captured.width > 0 && captured.height > 0) {
        return { width: captured.width, height: captured.height };
      }
      const url = `${wallpaperEngineUrl}${wallpaperEngineVersion ? `?v=${wallpaperEngineVersion}` : ""}`;
      const key = `engine:${url}`;
      if (sourceSizeCache.has(key)) return sourceSizeCache.get(key);
      try {
        const size = await loadImageSize(url);
        sourceSizeCache.set(key, size);
        return size;
      } catch (e) {
        return null;
      }
    }
    if (id === "commission-art") {
      if (!commissionArtUrl) return null;
      const key = `commission:${commissionArtUrl}`;
      if (sourceSizeCache.has(key)) return sourceSizeCache.get(key);
      try {
        const size = await loadImageSize(commissionArtUrl);
        sourceSizeCache.set(key, size);
        return size;
      } catch (e) {
        return null;
      }
    }
    if (isOcCropTarget(id)) {
      const entry = ocEditorState.images.get(ocCropSlot(id));
      const url = entry && !entry.removed ? entry.url : "";
      if (!url) return null;
      const key = `oc-editor-crop:${url}`;
      if (sourceSizeCache.has(key)) return sourceSizeCache.get(key);
      try {
        const size = await loadImageSize(url);
        sourceSizeCache.set(key, size);
        return size;
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  async function drawCommissionArt() {
    const token = ++commissionArtToken;
    const el = document.querySelector(".promo-art");
    if (!el) return;
    if (!commissionArtUrl) {
      el.style.backgroundImage = "none";
      el.classList.remove("has-custom-art");
      return;
    }
    el.style.backgroundImage = `url("${commissionArtUrl}")`;
    el.classList.add("has-custom-art");
    let size = null;
    try { size = await getWallpaperSourceSize("commission-art"); } catch (e) {}
    if (token !== commissionArtToken) return;
    if (!paintImageCrop(el, cropFor("commission-art"), size)) {
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = "center";
    }
  }

  function paintImageCrop(el, crop, size) {
    const width = el.clientWidth;
    const height = el.clientHeight;
    if (!width || !height || !size || !size.width || !size.height) return false;
    const cover = Math.max(width / size.width, height / size.height);
    const displayWidth = size.width * cover * crop.zoom / 100;
    const displayHeight = size.height * cover * crop.zoom / 100;
    el.style.backgroundSize = `${(displayWidth / width * 100).toFixed(4)}% ${(displayHeight / height * 100).toFixed(4)}%`;
    el.style.backgroundPosition = `${crop.x}% ${crop.y}%`;
    el.style.backgroundRepeat = "no-repeat";
    el.style.backgroundColor = crop.zoom < 100 ? "#dfe8ee" : "";
    el.style.transform = "none";
    el.style.transformOrigin = "center center";
    return true;
  }

  function paintVideoCrop(video, crop, size) {
    const frame = video.parentElement;
    const width = frame ? frame.clientWidth : 0;
    const height = frame ? frame.clientHeight : 0;
    if (!width || !height || !size || !size.width || !size.height) return false;
    const cover = Math.max(width / size.width, height / size.height);
    const displayWidth = size.width * cover * crop.zoom / 100;
    const displayHeight = size.height * cover * crop.zoom / 100;
    const widthRatio = displayWidth / width;
    const heightRatio = displayHeight / height;
    video.style.width = `${(widthRatio * 100).toFixed(4)}%`;
    video.style.height = `${(heightRatio * 100).toFixed(4)}%`;
    video.style.left = `${(-(widthRatio - 1) * crop.x).toFixed(4)}%`;
    video.style.top = `${(-(heightRatio - 1) * crop.y).toFixed(4)}%`;
    video.style.right = "auto";
    video.style.bottom = "auto";
    video.style.objectFit = "fill";
    video.style.objectPosition = "center";
    video.style.transform = "none";
    video.style.transformOrigin = "center center";
    frame.style.backgroundColor = crop.zoom < 100 ? "#dfe8ee" : "";
    return true;
  }

  function cropRotationScale(width, height, rotation) {
    const value = normalizedCropRotation(rotation);
    if (!value || !width || !height) return 1;
    const radians = value * Math.PI / 180;
    const cos = Math.abs(Math.cos(radians));
    const sin = Math.abs(Math.sin(radians));
    return Math.max((width * cos + height * sin) / width, (width * sin + height * cos) / height);
  }

  function applyCropRotation(el, crop) {
    if (!el) return;
    const rotation = normalizedCropRotation(crop.rotation);
    const width = el.clientWidth;
    const height = el.clientHeight;
    el.style.transformOrigin = "center center";
    if (!rotation || !width || !height) {
      el.style.transform = "none";
      return;
    }
    const scale = cropRotationScale(width, height, rotation);
    el.style.transform = `rotate(${rotation}deg) scale(${scale.toFixed(5)})`;
  }

  function drawBuiltInWallpaper(wall) {
    stopWallpaperVideo();
    const el = $("#wallpaper");
    const override = themeAssetFor(presetWallpaperThemeKey(wall.id));
    if (override && override.kind === "video") {
      el.style.backgroundImage = "none";
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = "center";
      el.style.transform = "none";
      const layer = $("#wallpaperVideoLayer");
      const video = $("#wallpaperVideo");
      if (layer && video) {
        layer.classList.remove("hidden");
        layer.style.transform = "none";
        video.style.inset = "0";
        video.style.width = "100%";
        video.style.height = "100%";
        video.style.objectFit = "cover";
        video.style.transform = "none";
        video.style.transformOrigin = "center center";
        const themeKey = presetWallpaperThemeKey(wall.id);
        const applyThemeVideoCrop = () => {
          if (settings.wallpaper !== wall.id || themeAssetFor(themeKey)?.url !== override.url) return;
          const crop = cropFor(themeKey);
          const painted = video.videoWidth > 0
            && paintVideoCrop(video, crop, { width: video.videoWidth, height: video.videoHeight });
          if (!painted) {
            video.style.inset = "0";
            video.style.width = "100%";
            video.style.height = "100%";
            video.style.left = "";
            video.style.top = "";
            video.style.objectFit = "cover";
            video.style.transform = "none";
            layer.style.backgroundColor = "";
          }
          applyCropRotation(layer, crop);
        };
        video.onloadedmetadata = applyThemeVideoCrop;
        if (video.getAttribute("src") !== override.url) video.src = override.url;
        else applyThemeVideoCrop();
        video.play().catch(() => {});
      }
    } else if (override) {
      stopWallpaperVideo();
      el.style.backgroundImage = `url("${override.url}")`;
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = "center";
    } else if (wall.image) {
      el.style.backgroundImage = `url("${wall.image}")`;
      el.style.backgroundSize = "auto 86%";
      el.style.backgroundPosition = "right -20px bottom 62px";
    } else {
      el.style.backgroundImage = wall.gradient || "none";
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = "center";
    }
    el.style.backgroundRepeat = "no-repeat";
    el.style.transform = "none";
    el.style.transformOrigin = "center center";
    el.style.backgroundColor = "";
    if (wall.tone) document.documentElement.style.setProperty("--tone", wall.tone);
  }

  function drawImageBackground(url, id, size) {
    stopWallpaperVideo();
    const el = $("#wallpaper");
    const crop = cropFor(id);
    el.style.backgroundImage = `url("${url}")`;
    el.style.backgroundSize = "cover";
    el.style.backgroundPosition = "center";
    el.style.backgroundRepeat = "no-repeat";
    if (!paintImageCrop(el, crop, size)) {
      el.style.transform = "none";
      el.style.transformOrigin = "center center";
      el.style.backgroundColor = "";
    } else {
      applyCropRotation(el, crop);
    }
  }

  async function drawWallpaper(id) {
    const token = ++wallpaperToken;
    const el = $("#wallpaper");
    const video = $("#wallpaperVideo");
    const videoLayer = $("#wallpaperVideoLayer");

    if (id === "custom") {
      if (!customWallpaperUrl || !customWallpaper) {
        drawBuiltInWallpaper(C.wallpapers[0]);
        return false;
      }
      let size = null;
      try { size = await getWallpaperSourceSize("custom"); } catch (e) {}
      if (token !== wallpaperToken) return false;
      if (customWallpaper.kind === "video") {
        const crop = cropFor("custom");
        el.style.backgroundImage = "none";
        el.style.transform = "none";
        el.style.backgroundColor = "";
        video.src = customWallpaperUrl;
        videoLayer.classList.remove("hidden");
        if (!paintVideoCrop(video, crop, size)) {
          video.style.transform = "none";
          video.style.inset = "0";
          video.style.width = "100%";
          video.style.height = "100%";
          video.style.objectFit = "cover";
        }
        applyCropRotation(videoLayer, crop);
        video.play().catch(() => {});
        return true;
      }
      drawImageBackground(customWallpaperUrl, "custom", size);
      return true;
    }

    if (id === "wallpaper-engine") {
      const url = `${wallpaperEngineUrl}${wallpaperEngineVersion ? `?v=${wallpaperEngineVersion}` : ""}`;
      try {
        const probe = await fetch(url, { method: "HEAD", cache: "no-store" });
        if (!probe.ok) throw Error("no local Wallpaper Engine loop yet");
      } catch (e) {
        if (token === wallpaperToken) {
          drawBuiltInWallpaper(C.wallpapers[0]);
          toast("还没有从 Wallpaper Engine 抓取壁纸，请在设置里点一下抓取按钮。");
        }
        return false;
      }
      if (token !== wallpaperToken) return false;
      let size = null;
      try { size = await getWallpaperSourceSize("wallpaper-engine"); } catch (e) {}
      if (token !== wallpaperToken) return false;
      drawImageBackground(url, "wallpaper-engine", size);
      return true;
    }

    const wall = C.wallpapers.find((w) => w.id === id) || C.wallpapers[0];
    drawBuiltInWallpaper(wall);
    return true;
  }

  function applySettings() {
    drawWallpaper(settings.wallpaper);
    $("#app").classList.toggle("clock-off", !settings.showClock);
    $("#app").classList.toggle("bio-off", !settings.showGreeting);
    $("#app").classList.toggle("wallpaper-grain-off", settings.showWallpaperGrain === false);
    $("#siteBio").classList.toggle("is-hidden", !settings.showGreeting);
    renderClockSurfaces();
    updateClockSettingsEntry();
  }

  function persistSettings() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch (e) {}
  }

  function setText(selector, value) { $(selector).textContent = value || ""; }

  function renderStatic() {
    const site = C.site;
    document.documentElement.lang = C.meta.lang || "zh-CN";
    document.title = C.meta.title || site.name;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.content = C.meta.description || "";

    setText("#rankLabel", site.homeBadge);
    setText("#rankValue", site.homeNumber);
    setText("#siteNameTop", site.name);
    setText("#siteCounter", site.counter);
    setText("#siteBio", site.bio);

    setText("#primaryKicker", C.hero.primary.kicker);
    setText("#primaryTitle", C.hero.primary.title);
    setText("#primaryHint", C.hero.primary.hint);
    setText("#secondaryKicker", C.hero.secondary.kicker);
    setText("#secondaryTitle", C.hero.secondary.title);
    setText("#secondaryHint", C.hero.secondary.hint);
    $("#primaryCard").dataset.section = C.hero.primary.section;
    $("#secondaryCard").dataset.section = C.hero.secondary.section;
    $("#primaryCard").setAttribute("aria-label", `打开${C.hero.primary.title}`);
    $("#secondaryCard").setAttribute("aria-label", `打开${C.hero.secondary.title}`);

    $("#bannerRow").innerHTML = C.promos.map((p) => {
      if (p.layout === "gacha") {
        const stamina = C.stamina || {};
        const fill = Math.max(0, Math.min(100, Number(stamina.percent ?? 100)));
        const action = p.placeholder
          ? `data-placeholder-promo="${esc(p.placeholderText || p.title + "还没有内容。")}" aria-disabled="true"`
          : `data-section="${esc(p.section)}"`;
        const leftAction = p.leftSection ? `data-section="${esc(p.leftSection)}"` : action;
        const outerAction = p.leftSection ? "" : action;
        return `<div class="promo-card promo-gacha theme-${esc(p.theme || "sunset")}" role="group" ${outerAction} aria-label="${esc(p.title)} / ${esc(p.artLabel || "游戏模式")}">
          ${p.ribbon ? `<span class="gacha-ribbon">${esc(p.ribbon)}</span>` : ""}
          <span class="gacha-module">
            <button class="gacha-piece gacha-mode gacha-left" type="button" ${leftAction} aria-label="${esc(p.leftLabel || p.title)}"><span class="gacha-left-art gacha-mode-image"></span>${p.leftLabel ? `<span class="gacha-album-label">${esc(p.leftLabel)}</span>` : ""}</button>
            <button class="gacha-piece gacha-mode gacha-right" type="button" ${action} aria-label="${esc(p.artLabel || "游戏模式")}"><span class="gacha-art" data-default-art="${esc(p.art || "")}"></span></button>
            <span class="gacha-stamina"><span>${esc(stamina.label || "PLAY Pt.")} <b>${esc(stamina.value || "120 / 120")}</b></span><i><em style="width:${fill}%"></em></i></span>
          </span>
        </div>`;
      }
      return `<button class="promo-card${p.layout === "commission" ? " promo-commission" : ""} theme-${esc(p.theme)}" type="button" data-section="${esc(p.section)}" aria-label="${esc(p.title)}">
        <span class="promo-bg" aria-hidden="true"><span class="promo-art"></span></span>
        <span class="promo-badge">${esc(p.badge || p.eyebrow || "FEATURED")}</span>
        <span class="promo-copy">
          <strong class="promo-title">${esc(p.title)}</strong>
          <span class="promo-text">${esc(p.text)}</span>
        </span>
      </button>`;
    }).join("");
    const gachaArt = document.querySelector(".gacha-art");
    if (gachaArt && gachaArt.dataset.defaultArt) gachaArt.style.backgroundImage = `url("${gachaArt.dataset.defaultArt}")`;
    applyGachaTheme();

    const quickTone = { user: "oc", note: "novel", star: "commission", image: "gallery", book: "journal", heart: "about", link: "links", grid4: "more" };
    $("#quickGrid").innerHTML = C.shortcuts.map((item) => {
      const attr = item.section ? `data-section="${esc(item.section)}"` : `data-action="${esc(item.action)}"`;
      const tone = quickTone[item.icon] || "other";
      return `<button class="quick-btn quick-tone-${tone}${item.icon === "grid4" ? " is-more" : ""}" type="button" ${attr} aria-label="${esc(item.label)}">${quickIconMarkup(item.icon)}<span class="quick-label">${esc(item.label)}</span>${item.dot ? '<span class="quick-dot" aria-hidden="true"></span>' : ""}</button>`;
    }).join("");

    const quickItems = C.quickPanel.filter((item) => !READ_ONLY_SHARE || item.action !== "editor");
    const publishButton = READ_ONLY_SHARE ? "" : `<button class="quick-panel-btn" type="button" data-action="share-export" title="把当前浏览器里的 OC、稿件、图片等真实资料打包成只读游客网站">${icon("folder")}<span>发布游客站</span></button>`;
    $("#quickPanelGrid").innerHTML = quickItems.map((item) => {
      const attr = item.section ? `data-section="${esc(item.section)}"` : `data-action="${esc(item.action)}"`;
      return `<button class="quick-panel-btn" type="button" ${attr}>${icon(item.icon)}<span>${esc(item.label)}</span></button>`;
    }).join("") + publishButton;

    renderWallpaperOptions();
    drawCommissionArt();
  }

  function renderWallpaperOptions() {
    const select = $("#wallpaperSelect");
    const current = select.value || settings.wallpaper;
    const builtIn = C.wallpapers.map((w) => `<option value="${esc(w.id)}">${esc(w.name)}</option>`).join("");
    const customLabel = customWallpaper ? `${READ_ONLY_SHARE ? "已上传的壁纸" : "我的上传"}${customWallpaper.kind === "video" ? "视频" : "壁纸"}` : "我的上传（先选择文件）";
    let options = builtIn;
    if (customWallpaper || !READ_ONLY_SHARE) options += `<option value="custom">${esc(customLabel)}</option>`;
    if (!READ_ONLY_SHARE) options += '<option value="wallpaper-engine">Wallpaper Engine 当前壁纸（短循环）</option>';
    select.innerHTML = options;
    if ([...select.options].some((o) => o.value === current)) select.value = current;
  }

  function cropIsAdjustable(id) { return id === "custom" || id === "wallpaper-engine" || id === "commission-art" || id === "asset-crop" || isOcCropTarget(id) || (typeof id === "string" && (id.startsWith("theme:wallpaper:") || id.startsWith("novel-hero:"))); }

  function updateRecropButton() {
    const id = $("#wallpaperSelect").value;
    const engineReady = !!(wallpaperEngineInfo && wallpaperEngineInfo.captured);
    const canCrop = (id === "wallpaper-engine" && engineReady) || (id === "custom" && !!customWallpaperUrl);
    $("#wallpaperCropBtn").classList.toggle("hidden", !canCrop);
    $("#wallpaperCropBtn").textContent = id === "custom" ? "重新裁剪这张上传壁纸" : "重新裁剪小红车当前壁纸";
  }

  function updateCropView() {
    const canvas = $("#wallpaperCropCanvas");
    const previewVideo = $("#wallpaperCropVideo");
    const mover = $("#wallpaperCropMover");
    const crop = draftCrop;
    let imageUrl = "";
    let isVideo = false;
    const themeAsset = draftWallpaperId.startsWith("theme:wallpaper:") ? themeAssetFor(draftWallpaperId) : null;
    if (draftWallpaperId === "custom" && customWallpaper) {
      if (customWallpaper.kind === "video") isVideo = true;
      else imageUrl = customWallpaperUrl;
    } else if (themeAsset) {
      imageUrl = themeAsset.url;
      if (themeAsset.kind === "video") isVideo = true;
    } else if (draftWallpaperId.startsWith("novel-hero:") && novelHeroCropContext && novelHeroCropContext.id === draftWallpaperId) {
      imageUrl = novelHeroCropContext.url;
    } else if (draftWallpaperId === "wallpaper-engine") {
      imageUrl = `${wallpaperEngineUrl}${wallpaperEngineVersion ? `?v=${wallpaperEngineVersion}` : ""}`;
    } else if (draftWallpaperId === "commission-art") {
      imageUrl = commissionArtUrl;
    } else if (draftWallpaperId === "asset-crop" && pendingAssetCrop) {
      imageUrl = pendingAssetCrop.url;
    } else if (isOcCropTarget(draftWallpaperId)) {
      const entry = ocEditorState.images.get(ocCropSlot(draftWallpaperId));
      imageUrl = entry && !entry.removed ? entry.url : "";
    }
    $("#cropZoomValue").textContent = `${crop.zoom}%`;
    const rotation = normalizedCropRotation(crop.rotation);
    $("#cropRotationInput").value = rotation;
    $("#cropRotationValue").textContent = `${rotation}°`;
    if (isVideo) {
      const videoUrl = draftWallpaperId === "custom" ? customWallpaperUrl : imageUrl;
      canvas.classList.add("hidden");
      previewVideo.classList.remove("hidden");
      if (previewVideo.getAttribute("src") !== videoUrl) previewVideo.src = videoUrl;
      if (!paintVideoCrop(previewVideo, crop, cropSourceSize)) {
        previewVideo.style.inset = "0";
        previewVideo.style.width = "100%";
        previewVideo.style.height = "100%";
        previewVideo.style.objectFit = "cover";
        previewVideo.style.transform = "none";
      }
      previewVideo.play().catch(() => {});
    } else {
      previewVideo.classList.add("hidden");
      previewVideo.pause();
      previewVideo.removeAttribute("src");
      previewVideo.load();
      canvas.classList.remove("hidden");
      if (imageUrl) {
        canvas.style.backgroundImage = `url("${imageUrl}")`;
        if (!paintImageCrop(canvas, crop, cropSourceSize)) {
          canvas.style.backgroundSize = "cover";
          canvas.style.backgroundPosition = "center";
          canvas.style.transform = "none";
          canvas.style.backgroundColor = "";
        }
      } else {
        canvas.style.backgroundImage = "linear-gradient(135deg,#cbd9e3,#eef4f7)";
        canvas.style.transform = "none";
        canvas.style.backgroundColor = "";
      }
    }
    if (draftWallpaperId === "asset-crop" && pendingAssetCrop && pendingAssetCrop.shape) {
      mover.style.transform = "none";
      applyCropRotation(canvas, crop);
    } else {
      applyCropRotation(mover, crop);
    }
  }

  function cropOverflowAtZoom() {
    const frame = $("#wallpaperCropFrame");
    const frameWidth = frame.clientWidth;
    const frameHeight = frame.clientHeight;
    if (!frameWidth || !frameHeight || !cropSourceSize || !cropSourceSize.width || !cropSourceSize.height) return null;
    const frameAspect = frameWidth / frameHeight;
    const sourceAspect = cropSourceSize.width / cropSourceSize.height;
    const zoom = draftCrop.zoom / 100;
    let widthFactor = zoom;
    let heightFactor = zoom;
    if (sourceAspect >= frameAspect) widthFactor = sourceAspect / frameAspect * zoom;
    else heightFactor = frameAspect / sourceAspect * zoom;
    return { width: widthFactor - 1, height: heightFactor - 1 };
  }

  function syncDraftWallpaper(id) {
    draftWallpaperId = id;
    draftCrop = cropFor(id);
    cropSourceSize = null;
    updateRecropButton();
    updateCropView();
    if (cropIsAdjustable(id)) {
      getWallpaperSourceSize(id).then((size) => {
        if (draftWallpaperId === id) { cropSourceSize = size; updateCropView(); }
      }).catch(() => {});
    }
  }

  async function openCropLayer(id, resetCrop = false) {
    if (id === "custom" && !customWallpaperUrl) { toast("请先选择一张本地图片或视频。"); return; }
    if (id === "wallpaper-engine" && !(wallpaperEngineInfo && wallpaperEngineInfo.captured)) { toast("请先抓取小红车当前壁纸。"); return; }
    if (id === "commission-art" && !commissionArtUrl) { toast("请先上传约稿按钮背景图。"); return; }
    if (id === "asset-crop" && !pendingAssetCrop) { toast("请先选择一张图片。"); return; }
    if (id.startsWith("novel-hero:") && (!novelHeroCropContext || novelHeroCropContext.id !== id)) {
      toast("请重新打开章节封面取景。");
      return;
    }
    if (isOcCropTarget(id)) {
      const entry = ocEditorState.images.get(ocCropSlot(id));
      if (!ocEditorState.open || !ocEditorState.draft || !entry || entry.removed || !entry.url) {
        toast("请先为这个位置上传一张图片。");
        return;
      }
    }
    const isCommissionArt = id === "commission-art";
    const lockRotation = isCommissionArt || id.startsWith("novel-hero:");
    if (id !== "asset-crop") $("#wallpaperCropFrame").classList.remove("crop-shape-gacha-left", "crop-shape-gacha-right");
    $("#cropRotateBar").classList.toggle("hidden", lockRotation);
    $("#cropTransformHandle").classList.toggle("hidden", lockRotation);
    if (id === "asset-crop") {
      const frame = $("#wallpaperCropFrame");
      frame.classList.toggle("crop-shape-gacha-left", pendingAssetCrop.shape === "gacha-left");
      frame.classList.toggle("crop-shape-gacha-right", pendingAssetCrop.shape === "gacha-right");
      $("#cropTitle").textContent = pendingAssetCrop.title || "裁剪图片";
      $("#cropRatioText").textContent = pendingAssetCrop.ratioText || "取景框与图片卡片的显示比例一致 · 拖动取景后再应用";
      $("#wallpaperCropFrame").style.aspectRatio = String(pendingAssetCrop.aspect || 1);
      $("#wallpaperCropFrame").setAttribute("aria-label", "自定义图片卡片的裁剪区域");
    } else if (id === "oc-card") {
      $("#cropTitle").textContent = "裁剪成员卡头像";
      $("#cropRatioText").textContent = "取景框与成员卡头像为同一比例（79 : 100）";
      $("#wallpaperCropFrame").style.aspectRatio = "79 / 100";
      $("#wallpaperCropFrame").setAttribute("aria-label", "成员卡头像的固定比例裁剪区域");
    } else if (id === "oc-intro") {
      $("#cropTitle").textContent = "裁剪自我介绍图片";
      $("#cropRatioText").textContent = "取景框与自我介绍图片为同一比例（115 : 56）";
      $("#wallpaperCropFrame").style.aspectRatio = "115 / 56";
      $("#wallpaperCropFrame").setAttribute("aria-label", "自我介绍图片的固定比例裁剪区域");
    } else if (id.startsWith("theme:wallpaper:")) {
      const themeAsset = themeAssetFor(id);
      const phoneWidth = Math.max(1, ($("#app") && $("#app").clientWidth) || 424);
      $("#cropTitle").textContent = themeAsset && themeAsset.kind === "video" ? "裁剪默认视频壁纸" : "裁剪预设壁纸";
      $("#cropRatioText").textContent = `取景框与状态栏下方到菜单之间的壁纸显示区域同比例（${phoneWidth} : 760）· 拖动、缩放、旋转后取景`;
      $("#wallpaperCropFrame").style.aspectRatio = `${phoneWidth} / 760`;
      $("#wallpaperCropFrame").setAttribute("aria-label", "默认视频壁纸的裁剪区域");
    } else if (id.startsWith("novel-hero:")) {
      const hero = document.querySelector(".novel-section-hero");
      const heroWidth = Math.max(1, (hero && hero.clientWidth) || 452);
      const heroHeight = Math.max(1, (hero && hero.clientHeight) || 118);
      $("#cropTitle").textContent = "移动章节封面取景";
      $("#cropRatioText").textContent = `取景框与此页顶部章节封面的背景显示比例一致（${heroWidth} : ${heroHeight}）· 拖动、缩放后取景`;
      $("#wallpaperCropFrame").style.aspectRatio = `${heroWidth} / ${heroHeight}`;
      $("#wallpaperCropFrame").setAttribute("aria-label", "章节顶部封面的裁剪区域");
    } else if (isCommissionArt) {
      $("#cropTitle").textContent = "裁剪约稿按钮背景图";
      $("#cropRatioText").textContent = "取景框与约稿展示大横幅为同一比例";
      $("#wallpaperCropFrame").style.aspectRatio = "85 / 22";
      $("#wallpaperCropFrame").setAttribute("aria-label", "约稿按钮背景图的固定比例裁剪区域");
    } else {
      $("#cropTitle").textContent = "裁剪壁纸";
      const wallpaperArea = $("#wallpaper");
      const wallpaperWidth = Math.max(1, (wallpaperArea && wallpaperArea.clientWidth) || 424);
      const wallpaperHeight = Math.max(1, (wallpaperArea && wallpaperArea.clientHeight) || 760);
      $("#cropRatioText").textContent = `取景框与状态栏到菜单之间的首页壁纸显示区域同比例（${wallpaperWidth} : ${wallpaperHeight}）`;
      $("#wallpaperCropFrame").style.aspectRatio = `${wallpaperWidth} / ${wallpaperHeight}`;
      $("#wallpaperCropFrame").setAttribute("aria-label", "固定比例的壁纸裁剪区域");
    }
    draftWallpaperId = id;
    draftCrop = resetCrop ? cropDefaultFor(id) : cropFor(id);
    try { cropSourceSize = await getWallpaperSourceSize(id); } catch (e) { cropSourceSize = null; }
    if (draftWallpaperId !== id) return;
    updateRecropButton();
    $("#cropLayer").classList.remove("hidden");
    updateCropView();
  }

  function closeCropLayer() {
    $("#cropLayer").classList.add("hidden");
    const previewVideo = $("#wallpaperCropVideo");
    previewVideo.pause();
    previewVideo.removeAttribute("src");
    previewVideo.load();
    $("#wallpaperCropVideo").classList.add("hidden");
    if (draftWallpaperId === "asset-crop" && pendingAssetCrop) {
      try { URL.revokeObjectURL(pendingAssetCrop.url); } catch (e) {}
      pendingAssetCrop = null;
    }
    if (draftWallpaperId && draftWallpaperId.startsWith("novel-hero:")) novelHeroCropContext = null;
  }

  function startAssetCrop(file, options) {
    if (pendingAssetCrop && pendingAssetCrop.url) { try { URL.revokeObjectURL(pendingAssetCrop.url); } catch (e) {} }
    pendingAssetCrop = { file, url: URL.createObjectURL(file), title: options.title || "裁剪图片", aspect: options.aspect || 1, ratioText: options.ratioText || "", commit: options.commit, shape: options.shape || "" };
    openCropLayer("asset-crop", true).catch(() => { toast("读取图片失败，请换一张图片试试。"); closeCropLayer(); });
  }

  async function cropPendingAsset(pending, crop) {
    const image = new Image();
    image.src = pending.url;
    await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = () => reject(Error("image load failed")); });
    const aspect = Number(pending.aspect) || 1;
    const maxSide = 1600;
    const outWidth = Math.max(1, Math.round(aspect >= 1 ? maxSide : maxSide * aspect));
    const outHeight = Math.max(1, Math.round(aspect >= 1 ? maxSide / aspect : maxSide));
    const canvas = document.createElement("canvas");
    canvas.width = outWidth;
    canvas.height = outHeight;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, outWidth, outHeight);
    const cover = Math.max(outWidth / image.naturalWidth, outHeight / image.naturalHeight);
    const zoom = crop.zoom / 100;
    const drawWidth = image.naturalWidth * cover * zoom;
    const drawHeight = image.naturalHeight * cover * zoom;
    const left = (outWidth - drawWidth) * crop.x / 100;
    const top = (outHeight - drawHeight) * crop.y / 100;
    const rotation = normalizedCropRotation(crop.rotation);
    const rotationScale = cropRotationScale(outWidth, outHeight, rotation);
    ctx.save();
    ctx.translate(outWidth / 2, outHeight / 2);
    ctx.rotate(rotation * Math.PI / 180);
    ctx.scale(rotationScale, rotationScale);
    ctx.translate(-outWidth / 2, -outHeight / 2);
    ctx.drawImage(image, left, top, drawWidth, drawHeight);
    ctx.restore();
    const shaped = pending.shape === "gacha-left" || pending.shape === "gacha-right";
    if (shaped) {
      const w = outWidth, h = outHeight;
      ctx.save();
      ctx.globalCompositeOperation = "destination-in";
      ctx.beginPath();
      if (pending.shape === "gacha-left") {
        ctx.moveTo(.14 * w, 0); ctx.lineTo(.86 * w, 0);
        ctx.bezierCurveTo(.95 * w, 0, w, .035 * h, w, .09 * h);
        ctx.lineTo(w, .49 * h);
        ctx.bezierCurveTo(w, .53 * h, .975 * w, .55 * h, .93 * w, .56 * h);
        ctx.lineTo(.68 * w, .56 * h);
        ctx.bezierCurveTo(.64 * w, .563 * h, .62 * w, .588 * h, .62 * w, .62 * h);
        ctx.lineTo(.62 * w, .9 * h);
        ctx.bezierCurveTo(.62 * w, .955 * h, .58 * w, h, .52 * w, h);
        ctx.lineTo(.12 * w, h);
        ctx.bezierCurveTo(.05 * w, h, 0, .95 * h, 0, .88 * h);
        ctx.lineTo(0, .1 * h);
        ctx.bezierCurveTo(0, .04 * h, .05 * w, 0, .14 * w, 0);
      } else {
        ctx.moveTo(.12 * w, 0); ctx.lineTo(.86 * w, 0);
        ctx.bezierCurveTo(.94 * w, 0, w, .045 * h, w, .12 * h);
        ctx.lineTo(w, .9 * h);
        ctx.bezierCurveTo(w, .95 * h, .96 * w, h, .9 * w, h);
        ctx.lineTo(.46 * w, h);
        ctx.bezierCurveTo(.4 * w, h, .37 * w, .955 * h, .37 * w, .9 * h);
        ctx.lineTo(.37 * w, .62 * h);
        ctx.bezierCurveTo(.37 * w, .582 * h, .345 * w, .56 * h, .31 * w, .56 * h);
        ctx.lineTo(.08 * w, .56 * h);
        ctx.bezierCurveTo(.03 * w, .552 * h, 0, .52 * h, 0, .47 * h);
        ctx.lineTo(0, .09 * h);
        ctx.bezierCurveTo(0, .04 * h, .04 * w, 0, .12 * w, 0);
      }
      ctx.closePath();
      ctx.fillStyle = "#000";
      ctx.fill();
      ctx.restore();
    }
    const mime = shaped || /^image\/(png|gif|webp)$/i.test(pending.file.type || "") ? "image/png" : "image/jpeg";
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, 0.93));
    if (!blob) throw Error("canvas export failed");
    const baseName = String(pending.file.name || "image").replace(/\.[^.]+$/, "") || "image";
    const fileName = baseName + (mime === "image/png" ? "-裁剪.png" : "-裁剪.jpg");
    return new File([blob], fileName, { type: mime });
  }

  async function applyCropLayer() {
    if (!cropIsAdjustable(draftWallpaperId)) return;
    if (draftWallpaperId === "asset-crop") {
      const pending = pendingAssetCrop;
      const crop = { ...draftCrop };
      if (!pending) { closeCropLayer(); return; }
      try {
        const croppedFile = await cropPendingAsset(pending, crop);
        closeCropLayer();
        await pending.commit(croppedFile);
      } catch (e) {
        closeCropLayer();
        toast("裁剪图片失败：" + (e.message || e));
      }
      return;
    }
    if (draftWallpaperId.startsWith("novel-hero:")) {
      const heroContext = novelHeroCropContext;
      settings.wallpaperCrops[draftWallpaperId] = { zoom: draftCrop.zoom, x: draftCrop.x, y: draftCrop.y, rotation: 0 };
      persistSettings();
      closeCropLayer();
      if (heroContext && novelStudioState.draft && novelStudioState.draft.id === heroContext.novelId && novelStudioState.view === "sections") {
        renderNovelStudio();
      }
      toast("章节封面取景已保存。");
      return;
    }
    if (draftWallpaperId.startsWith("theme:wallpaper:")) {
      const themeKey = draftWallpaperId;
      settings.wallpaperCrops[themeKey] = { ...draftCrop };
      persistSettings();
      if (settings.wallpaper === themeKey.slice("theme:wallpaper:".length)) applySettings();
      closeCropLayer();
      toast("默认壁纸取景已保存。");
      return;
    }
    if (isOcCropTarget(draftWallpaperId)) {
      if (!ocEditorState.open || !ocEditorState.draft) { closeCropLayer(); return; }
      ocEditorState.draft[ocCropField(draftWallpaperId)] = normalizeOcCrop(draftCrop);
      markOcEditorDirty();
      closeCropLayer();
      renderOcEditor();
      toast("取景已更新到角色草稿，点「保存角色」后生效。");
      return;
    }
    if (draftWallpaperId === "commission-art") {
      settings.wallpaperCrops["commission-art"] = { zoom: draftCrop.zoom, x: draftCrop.x, y: draftCrop.y, rotation: 0 };
      persistSettings();
      drawCommissionArt();
      closeCropLayer();
      toast("约稿按钮背景图取景已保存。");
      return;
    }
    settings.wallpaper = draftWallpaperId;
    settings.wallpaperCrops[draftWallpaperId] = { ...draftCrop };
    if (!$("#settingsLayer").classList.contains("hidden")) {
      settings.showClock = $("#showClockInput").checked;
      settings.showGreeting = $("#showGreetingInput").checked;
      settings.showWallpaperGrain = $("#showWallpaperGrainInput").checked;
    }
    persistSettings();
    applySettings();
    closeCropLayer();
    closeLayers();
    toast("壁纸取景已保存。");
  }

  function tabsForSection(id) {
    if (id === "commissions" || id === "novels") return ["全部"];
    if (id === "gallery") return ["全部", ...galleryCategories];
    const section = C.sections[id];
    return section && section.tabs && section.tabs.length ? section.tabs : ["全部"];
  }

  function renderTabs(section) {
    const tabs = tabsForSection(state.section);
    if (!tabs.includes(state.tab)) state.tab = tabs[0];
    const bar = $("#sectionTabs");
    bar.classList.toggle("hidden", tabs.length <= 1);
    bar.innerHTML = tabs.length > 1
      ? tabs.map((tab) => `<button class="section-tab${tab === state.tab ? " is-active" : ""}" type="button" role="tab" aria-selected="${tab === state.tab}" data-tab="${esc(tab)}">${esc(tab)}</button>`).join("")
      : "";
  }

  function newNovelId(prefix = "novel") {
    return newOcId(prefix);
  }

  function normalizeNovelChapter(raw, index = 0) {
    const source = raw && typeof raw === "object" ? raw : {};
    let sections = (Array.isArray(source.sections) ? source.sections : []).map((item, sectionIndex) => {
      const section = item && typeof item === "object" ? item : {};
      const legacyBody = String(section.body || source.body || "");
      const html = typeof section.bodyHtml === "string" ? section.bodyHtml : (legacyBody ? legacyBody.split(/\n+/).filter(Boolean).map((line) => `<p>${esc(line)}</p>`).join("") : "<p></p>");
      return { id: String(section.id || "").trim() || newNovelId("section"), title: String(section.title || "").trim().slice(0, 100) || `${index + 1}-${sectionIndex + 1}`, bodyHtml: html.slice(0, 800000) };
    });
    if (!sections.length) sections = [{ id: newNovelId("section"), title: `${index + 1}-1`, bodyHtml: String(source.body || "").split(/\n+/).filter(Boolean).map((line) => `<p>${esc(line)}</p>`).join("") || "<p></p>" }];
    return {
      id: String(source.id || "").trim() || newNovelId("chapter"),
      title: String(source.title || "").trim().slice(0, 100) || `第${index + 1}章`,
      summary: String(source.summary || "").slice(0, 300),
      imageName: String(source.imageName || ""),
      sections,
    };
  }

  function normalizeNovelProfile(raw, index = 0) {
    const source = raw && typeof raw === "object" ? raw : {};
    let chapters = (Array.isArray(source.chapters) ? source.chapters : []).map(normalizeNovelChapter);
    if (!chapters.length) chapters = [{ id: newNovelId("chapter"), title: "第一章", body: "" }];
    const accents = EDITOR_ACCENTS.map((item) => item[0]);
    return {
      id: String(source.id || "").trim() || newNovelId("novel"),
      title: String(source.title || "").trim().slice(0, 100) || `未命名小说 ${index + 1}`,
      summary: String(source.summary || "").trim().slice(0, 500),
      category: String(source.category || "连载中").trim().slice(0, 24) || "连载中",
      status: String(source.status || "NOVEL").trim().slice(0, 18) || "NOVEL",
      accent: accents.includes(source.accent) ? source.accent : accents[index % accents.length],
      coverImageName: String(source.coverImageName || ""),
      chapters,
    };
  }

  function novelSeedProfiles() {
    const cards = C.sections && C.sections.novels && Array.isArray(C.sections.novels.cards) ? C.sections.novels.cards : [];
    return cards.map((card, index) => normalizeNovelProfile({
      title: card.title,
      summary: card.desc,
      category: card.category,
      status: card.status,
      accent: card.accent,
      chapters: [{ id: newNovelId("chapter"), title: "第一章", body: "" }],
    }, index));
  }

  function persistNovelProfiles() {
    localStorage.setItem(NOVELS_KEY, JSON.stringify(novelProfiles));
  }

  async function restoreNovelProfiles() {
    let raw = null;
    try { raw = localStorage.getItem(NOVELS_KEY); } catch (e) {}
    if (raw === null) {
      novelProfiles = novelSeedProfiles();
      try { persistNovelProfiles(); } catch (e) {}
    } else {
      let parsed = [];
      try { parsed = JSON.parse(raw); } catch (e) { parsed = []; }
      if (!Array.isArray(parsed)) parsed = [];
      novelProfiles = parsed.map((item, index) => normalizeNovelProfile(item, index));
    }
    if (state.section === "novels" && state.ready) renderNovelCards();
  }

  function novelProfileById(id) {
    return novelProfiles.find((item) => item.id === id) || null;
  }

  function novelMediaKey(kind, profileId, chapterId = "", sectionId = "") {
    if (kind === "cover") return `novel:${profileId}:cover`;
    if (kind === "chapter") return `novel:${profileId}:chapter:${chapterId}`;
    return `novel:${profileId}:chapter:${chapterId}:section:${sectionId}`;
  }

  function novelMediaKeysFor(profile) {
    const keys = [novelMediaKey("cover", profile.id)];
    (profile.chapters || []).forEach((chapter) => {
      keys.push(novelMediaKey("chapter", profile.id, chapter.id));
      (chapter.sections || []).forEach((section) => keys.push(novelMediaKey("section", profile.id, chapter.id, section.id)));
    });
    return keys;
  }

  function novelAssetUrl(key) {
    const entry = novelAssetUrls.get(key);
    return entry ? entry.url : "";
  }

  async function restoreNovelAssets() {
    for (const entry of novelAssetUrls.values()) {
      if (entry.owned && entry.url.startsWith("blob:")) { try { URL.revokeObjectURL(entry.url); } catch (e) {} }
    }
    novelAssetUrls = new Map();
    for (const profile of novelProfiles) {
      for (const key of novelMediaKeysFor(profile)) {
        const guest = guestMedia(key);
        if (guest) { novelAssetUrls.set(key, { url: guest.url, name: guest.name || "已上传图片", owned: false }); continue; }
        try {
          const record = await mediaGet(key);
          if (record && record.blob) novelAssetUrls.set(key, { url: URL.createObjectURL(record.blob), name: record.name || "已上传图片", owned: true });
        } catch (e) {}
      }
    }
  }

  function novelPlainText(html) {
    const holder = document.createElement("div");
    holder.innerHTML = String(html || "");
    return (holder.textContent || "").replace(/\u00a0/g, " ");
  }

  function sanitizeNovelHtml(html) {
    const allowed = new Set(["P", "BR", "B", "STRONG", "I", "EM", "U", "S", "STRIKE", "SPAN", "DIV", "FONT", "H2", "H3", "UL", "OL", "LI", "BLOCKQUOTE"]);
    const holder = document.createElement("div");
    holder.innerHTML = String(html || "");
    const clean = (parent) => {
      Array.from(parent.childNodes).forEach((node) => {
        if (node.nodeType === 3) return;
        if (node.nodeType !== 1) { node.remove(); return; }
        if (["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "LINK", "META"].includes(node.tagName)) { node.remove(); return; }
        clean(node);
        if (!allowed.has(node.tagName)) { const fragment = document.createDocumentFragment(); while (node.firstChild) fragment.appendChild(node.firstChild); node.replaceWith(fragment); return; }
        Array.from(node.attributes).forEach((attr) => {
          if (node.tagName === "FONT" && attr.name === "size" && /^[1-7]$/.test(attr.value)) return;
          if (attr.name === "style") {
            const safe = attr.value.split(";").map((part) => part.trim()).filter((part) => /^(font-weight|font-style|text-decoration|color|background-color|font-size|text-align|margin-left)\s*:\s*[#(),.%\w\s-]+$/i.test(part));
            node.setAttribute("style", safe.join(";"));
          } else node.removeAttribute(attr.name);
        });
        if (node.tagName === "A") node.removeAttribute("href");
      });
    };
    clean(holder);
    return holder.innerHTML;
  }

  function novelWordCount(profile) {
    return (profile.chapters || []).reduce((total, chapter) => total + (chapter.sections || []).reduce((sum2, section) => sum2 + novelPlainText(section.bodyHtml).replace(/\s+/g, "").length, 0), 0);
  }

  function novelCardMarkup(profile, index = 0) {
    const chapters = profile.chapters || [];
    const firstText = chapters.flatMap((chapter) => chapter.sections || []).map((section) => novelPlainText(section.bodyHtml).replace(/\s+/g, " ").trim()).find(Boolean) || "";
    const excerpt = profile.summary || firstText.slice(0, 100) || "点开即可编辑章节标题与正文。";
    const cover = novelAssetUrl(novelMediaKey("cover", profile.id));
    return `<div class="novel-record-entry${index === 0 ? " is-current" : ""}">
      <span class="novel-record-step" data-step="${String(index + 1).padStart(2, "0")}" aria-hidden="true"></span>
    <button class="content-card novel-card accent-${esc(profile.accent || "lavender")}" type="button" data-novel-open="${esc(profile.id)}" aria-label="打开小说：${esc(profile.title)}">
      <span class="novel-banner-bg">${cover ? `<img class="novel-cover-img" src="${esc(cover)}" alt="">` : `<span class="novel-banner-art" aria-hidden="true"></span>`}</span>
      <span class="novel-banner-scrim" aria-hidden="true"></span>
      <span class="novel-banner-top"><span>${esc(profile.status || "NOVEL")}</span><small>${chapters.length} CHAPTERS</small></span>
      <span class="novel-banner-copy">
        <small class="novel-banner-kicker">${esc(profile.category || "连载中")} · ${chapters.length} 章 · ${novelWordCount(profile)} 字</small>
        <h2 class="card-title">${esc(profile.title)}</h2>
        <p class="card-desc">${esc(excerpt)}</p>
      </span>
      <span class="novel-banner-cta">${READ_ONLY_SHARE ? "开始阅读" : "进入作品"}<b>›</b></span>
    </button></div>`;
  }

  function renderNovelCards() {
    if (state.section !== "novels" || state.ocId) return;
    const list = novelProfiles.slice();
    const container = $("#sectionCards");
    container.className = "section-cards novel-card-grid";
    container.innerHTML = list.length
      ? list.map((profile, index) => novelCardMarkup(profile, index)).join("")
      : `<div class="empty-state"><div class="loading-orbit" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><span>${novelProfiles.length ? "没有找到匹配的小说" : "还没有小说，点「＋ 新建小说」开始写第一篇。"}</span></div>`;
    $("#sectionCount").textContent = `${list.length} 本`;
    state.ready = true;
    updateNovelAdminBar();
  }

  function novelParagraphs(text) {
    const pieces = String(text || "").split(/\n+/).map((line) => line.trim()).filter(Boolean);
    if (!pieces.length) return `<p class="novel-reader-empty">这一章还没有正文。</p>`;
    return pieces.map((line) => `<p>${esc(line)}</p>`).join("");
  }

  function renderNovelChapterList() {
    const draft = novelStudioState.draft;
    $("#novelStudioHeading").textContent = draft.title;
    $("#novelStudioScope").textContent = READ_ONLY_SHARE ? "点章节卡片开始阅读" : "点章节卡片进入阅读 · 右上角可进入编辑";
    $("#novelStudioFooter").classList.add("hidden");
    const body = $("#novelStudioBody");
    const chapters = draft.chapters || [];
    body.innerHTML = `<div class="novel-outline-head">
        ${draft.summary ? `<p>${esc(draft.summary)}</p>` : ""}
        <small>${chapters.length} 章 · ${novelWordCount(draft)} 字${draft.category ? ` · ${esc(draft.category)}` : ""}</small>
        ${READ_ONLY_SHARE ? "" : `<button type="button" id="novelEditFullBtn">编辑小说 / 章节</button>`}
      </div>
      <div class="novel-chapter-hint"><button type="button" data-novel-rail-prev aria-label="上一章" title="上一章">‹</button><span>左右滑动选择章节</span><button type="button" data-novel-rail-next aria-label="下一章" title="下一章">›</button></div>
      <div class="novel-outline-list novel-chapter-carousel">${chapters.map((chapter, index) => {
        const excerpt = (chapter.sections || []).map((section) => novelPlainText(section.bodyHtml).replace(/\s+/g, " ").trim()).join(" ").trim();
        const count = (chapter.sections || []).reduce((sum, section) => sum + novelPlainText(section.bodyHtml).replace(/\s+/g, "").length, 0);
        const chapterImage = novelAssetUrl(novelMediaKey("chapter", draft.id, chapter.id));
        return `<div class="novel-outline-item">
        <button class="novel-outline-row" type="button" data-novel-chapter-open="${index}">
          <span class="novel-outline-label">${index === chapters.length - 1 && chapters.length > 1 ? "NOW · 终章" : `第${index + 1}章`}</span>
          <span class="novel-outline-node" aria-hidden="true"></span>
          <span class="novel-outline-card${chapterImage ? " has-image" : ""}">${chapterImage ? `<img class="novel-chapter-bg" src="${esc(chapterImage)}" alt="">` : ""}
            <span class="novel-outline-num">${String(index + 1).padStart(2, "0")}</span>
            <span class="novel-outline-copy"><strong>${esc(chapter.title)}</strong><small>${excerpt ? esc(excerpt.slice(0, 46)) : "本章还没有正文，点开等待更新"}${excerpt ? "…" : ""}</small></span>
            <span class="novel-outline-side"><small>${(chapter.sections || []).length} 段 · ${count} 字</small><b aria-hidden="true">›</b></span>
          </span>
        </button>
        ${READ_ONLY_SHARE ? "" : `<button class="novel-card-image-btn" type="button" data-novel-image-pick="chapter" data-novel-chapter-index="${index}" title="替换这一章的卡片图片">${chapterImage ? "换图" : "＋图"}</button>`}
        ${READ_ONLY_SHARE ? "" : `<button class="novel-card-image-btn novel-pick-commission-btn" type="button" data-novel-pick-commission="chapter" data-novel-chapter-index="${index}" title="直接选取已有稿件">稿件</button>`}
        </div>`;
      }).join("")}</div>`;
    body.scrollTop = 0;
  }

  function renderNovelSections() {
    const draft = novelStudioState.draft;
    const ci = Math.max(0, Math.min((draft.chapters || []).length - 1, novelStudioState.chapterIndex));
    novelStudioState.chapterIndex = ci;
    const chapter = draft.chapters[ci];
    const chapterImage = novelAssetUrl(novelMediaKey("chapter", draft.id, chapter.id));
    $("#novelStudioHeading").textContent = draft.title;
    $("#novelStudioScope").textContent = `第 ${ci + 1} 章 · ${chapter.title}`;
    $("#novelStudioFooter").classList.add("hidden");
    const body = $("#novelStudioBody");
    body.innerHTML = `<section class="novel-section-hero${chapterImage ? " has-image" : ""}">${chapterImage ? `<img class="novel-hero-image" src="${esc(chapterImage)}" alt="">` : ""}
        <div><button type="button" id="novelBackChaptersBtn">‹ 章节列表</button><small>CHAPTER ${String(ci + 1).padStart(2, "0")}</small><h3>${esc(chapter.title)}</h3>${chapter.summary ? `<p>${esc(chapter.summary)}</p>` : ""}</div>
        ${READ_ONLY_SHARE ? "" : `<span class="novel-section-admin">${chapterImage ? `<button type="button" data-novel-hero-crop="${ci}">调整封面取景</button>` : ""}<button type="button" id="novelEditFullBtn">编辑章节</button><button type="button" data-novel-section-add="${ci}">＋ 新建小分段</button></span>`}
      </section>
      <div class="novel-subsection-grid">${(chapter.sections || []).map((section, si) => {
        const image = novelAssetUrl(novelMediaKey("section", draft.id, chapter.id, section.id));
        const count = novelPlainText(section.bodyHtml).replace(/\s+/g, "").length;
        return `<div class="novel-subsection-item">
          <span class="novel-part-label">PART ${si + 1}</span>
          <span class="novel-part-node" aria-hidden="true"></span>
          <button type="button" class="novel-subsection-card${image ? " has-image" : ""}" data-novel-section-open="${si}" aria-label="${esc(`${ci + 1}-${si + 1} ${section.title || "章节分段"}，点击阅读`)}">
          ${image ? `<img src="${esc(image)}" alt="">` : ""}
          <span class="novel-subsection-code">${ci + 1}-${si + 1}</span>
          <strong>${esc(section.title)}</strong>
          <small>${count ? `${count} 字 · 点击阅读` : "点击查看正文"}</small>
          </button>
          ${READ_ONLY_SHARE ? "" : `<button class="novel-section-image-btn" type="button" data-novel-image-pick="section" data-novel-chapter-index="${ci}" data-novel-section-index="${si}" title="替换 ${ci + 1}-${si + 1} 的卡片图片">${image ? "换图" : "＋图"}</button>`}
          ${READ_ONLY_SHARE ? "" : `<button class="novel-section-image-btn novel-pick-commission-btn" type="button" data-novel-pick-commission="section" data-novel-chapter-index="${ci}" data-novel-section-index="${si}" title="直接选取已有稿件">稿件</button>`}
        </div>`;
      }).join("")}</div>`;
    requestAnimationFrame(() => paintNovelHeroCrop());
    body.scrollTop = 0;
  }

  function renderNovelReaderChapter() {
    const draft = novelStudioState.draft;
    const chapters = draft.chapters || [];
    const ci = Math.max(0, Math.min(chapters.length - 1, novelStudioState.chapterIndex));
    novelStudioState.chapterIndex = ci;
    const chapter = chapters[ci];
    const sections = chapter.sections || [];
    const si = Math.max(0, Math.min(sections.length - 1, novelStudioState.sectionIndex));
    novelStudioState.sectionIndex = si;
    const section = sections[si];
    const count = novelPlainText(section.bodyHtml).replace(/\s+/g, "").length;
    $("#novelStudioHeading").textContent = draft.title;
    $("#novelStudioScope").textContent = `${ci + 1}-${si + 1} · ${section.title}`;
    $("#novelStudioFooter").classList.add("hidden");
    const body = $("#novelStudioBody");
    body.innerHTML = `<article class="novel-reading-page">
      <div class="novel-reading-top">
        <button type="button" id="novelBackSectionsBtn">‹ 小分段列表</button>
        ${READ_ONLY_SHARE ? "" : `<button type="button" id="novelEditSectionBtn">编辑本段正文</button>`}
      </div>
      <div class="novel-paper">
        <header class="novel-reading-head"><small>${ci + 1}-${si + 1} · ${esc(chapter.title)}</small><h2>${esc(section.title)}</h2><span>${count} 字</span></header>
        <div class="novel-rich-content" id="novelReaderContent">${sanitizeNovelHtml(section.bodyHtml)}</div>
        <footer class="novel-reading-pager">
          <button type="button" id="novelPrevSectionBtn"${si === 0 ? " disabled" : ""}>‹ 上一段</button>
          <span>${ci + 1}-${si + 1} · ${si + 1} / ${sections.length}</span>
          <button type="button" id="novelNextSectionBtn"${si === sections.length - 1 ? " disabled" : ""}>下一段 ›</button>
        </footer>
      </div>
    </article>`;
    body.scrollTop = 0;
  }

  function renderNovelSectionEditor() {
    const draft = novelStudioState.draft;
    const ci = novelStudioState.chapterIndex;
    const si = novelStudioState.sectionIndex;
    const chapter = draft.chapters[ci];
    const section = chapter.sections[si];
    const image = novelAssetUrl(novelMediaKey("section", draft.id, chapter.id, section.id));
    $("#novelStudioHeading").textContent = chapter.title;
    $("#novelStudioScope").textContent = `富文本正文 · ${ci + 1}-${si + 1}`;
    $("#novelStudioFooter").classList.add("hidden");
    const body = $("#novelStudioBody");
    body.innerHTML = `<div class="novel-rt-head">
        <button type="button" id="novelSectionBackBtn">‹ 小分段列表</button>
        <span class="novel-rt-image-actions">
          <button type="button" data-novel-image-pick="section">${image ? "更换小分段图片" : "上传小分段图片"}</button>
          <button type="button" data-novel-pick-commission="section">选取稿件</button>
          ${image ? `<button type="button" data-novel-image-remove="section">移除图片</button>` : ""}
          <button type="button" data-novel-section-delete="${si}">${novelStudioState.pendingSectionDelete ? "再点一次确认删除本段" : "删除本段"}</button>
        </span>
      </div>
      ${image ? `<img class="novel-rt-cover-preview" src="${esc(image)}" alt="">` : ""}
      <label class="editor-field"><span>小分段标题（编号 ${ci + 1}-${si + 1}）</span><input id="novelSectionTitleInput" type="text" maxlength="100" value="${esc(section.title)}" placeholder="例如 相遇 / 序章"></label>
      <div class="novel-rt-toolbar" role="toolbar" aria-label="富文本工具">
        <button type="button" data-rt-cmd="bold" title="加粗"><b>B</b></button>
        <button type="button" data-rt-cmd="italic" title="斜体"><i>I</i></button>
        <button type="button" data-rt-cmd="underline" title="下划线"><u>U</u></button>
        <button type="button" data-rt-cmd="strikeThrough" title="删除线"><s>S</s></button>
        <span class="novel-rt-sep"></span>
        <button type="button" data-rt-size="2" title="小号字">小</button>
        <button type="button" data-rt-size="3" title="标准字号">标准</button>
        <button type="button" data-rt-size="5" title="大号字">大</button>
        <button type="button" data-rt-size="6" title="特大字">特大</button>
        <span class="novel-rt-sep"></span>
        <button type="button" data-rt-block="h2" title="大标题">H2</button>
        <button type="button" data-rt-block="h3" title="小标题">H3</button>
        <button type="button" data-rt-block="p" title="正文段落">正文</button>
        <button type="button" data-rt-block="blockquote" title="引用">引用</button>
        <span class="novel-rt-sep"></span>
        <button type="button" data-rt-cmd="insertUnorderedList" title="无序列表">• 列表</button>
        <button type="button" data-rt-cmd="insertOrderedList" title="有序列表">1. 列表</button>
        <button type="button" data-rt-cmd="justifyLeft" title="左对齐">左</button>
        <button type="button" data-rt-cmd="justifyCenter" title="居中">中</button>
        <button type="button" data-rt-cmd="justifyRight" title="右对齐">右</button>
        <span class="novel-rt-sep"></span>
        <button type="button" data-rt-color="#d84b6b" class="rt-color-dot" style="color:#d84b6b" title="玫红文字">●</button>
        <button type="button" data-rt-color="#3c78d8" class="rt-color-dot" style="color:#3c78d8" title="蓝色文字">●</button>
        <button type="button" data-rt-color="#2c9b7b" class="rt-color-dot" style="color:#2c9b7b" title="绿色文字">●</button>
        <button type="button" data-rt-highlight="#ffe08a" class="rt-color-dot" style="color:#b38a23" title="黄色高亮">●</button>
        <button type="button" data-rt-cmd="undo" title="撤销">↶</button>
        <button type="button" data-rt-cmd="redo" title="重做">↷</button>
        <button type="button" data-rt-cmd="removeFormat" title="清除格式">清除</button>
      </div>
      <div class="novel-rt-editor" id="novelRichEditor" contenteditable="true" spellcheck="false">${sanitizeNovelHtml(section.bodyHtml) || "<p><br></p>"}</div>
      <div class="novel-rt-actions"><button type="button" id="novelSectionCancelBtn">取消</button><button type="button" id="novelSectionSaveBtn">保存本段正文</button></div>`;
    body.scrollTop = 0;
  }

  function renderNovelStudio() {
    if (novelStudioState.view === "sections") { renderNovelSections(); return; }
    if (novelStudioState.view === "sectionEditor") { renderNovelSectionEditor(); return; }
    if (novelStudioState.view === "chapters") { renderNovelChapterList(); return; }
    if (novelStudioState.view === "reader") { renderNovelReaderChapter(); return; }
    const body = $("#novelStudioBody");
    if (novelStudioState.reading) {
      const profile = novelStudioState.draft;
      $("#novelStudioHeading").textContent = profile.title;
      $("#novelStudioScope").textContent = "游客只读阅读 · 点击右上角关闭返回小说列表";
      $("#novelStudioFooter").classList.add("hidden");
      body.innerHTML = `<article class="novel-reader">
        ${profile.summary ? `<p class="novel-reader-summary">${esc(profile.summary)}</p>` : ""}
        <p class="novel-reader-meta">${(profile.chapters || []).length} 章 · ${novelWordCount(profile)} 字</p>
        ${(profile.chapters || []).map((chapter, index) => `<section class="novel-reader-chapter">
          <h3><span>${String(index + 1).padStart(2, "0")}</span>${esc(chapter.title)}</h3>
          <div class="novel-reader-text">${novelParagraphs(chapter.body)}</div>
        </section>`).join("")}
      </article>`;
      body.scrollTop = 0;
      return;
    }
    const draft = novelStudioState.draft;
    $("#novelStudioHeading").textContent = novelStudioState.isNew ? "新建小说" : "编辑小说";
    $("#novelStudioScope").textContent = "只保存在本浏览器 · 保存后同步到小说列表 · 发布游客站时导出章节与正文";
    $("#novelStudioFooter").classList.remove("hidden");
    $("#novelStudioStateText").textContent = novelStudioDirty() ? "有未保存的修改" : (novelStudioState.isNew ? "新小说尚未保存" : "已保存，没有未保存的修改");
    $("#novelStudioSaveBtn").textContent = novelStudioState.isNew ? "保存新小说" : "保存小说";
    $("#novelStudioSaveBtn").disabled = !novelStudioDirty();
    const deleteBtn = $("#novelStudioDeleteBtn");
    deleteBtn.classList.toggle("hidden", novelStudioState.isNew);
    deleteBtn.textContent = novelStudioState.pendingDelete ? "再点一次确认删除" : "删除这本小说";
    body.innerHTML = `<div class="editor-group novel-meta-group">
        <h3>小说信息</h3>
        <label class="editor-field"><span>小说标题</span><input id="novelTitleInput" data-novel-title type="text" maxlength="100" value="${esc(draft.title)}" placeholder="输入小说标题" autocomplete="off"></label>
        <label class="editor-field"><span>简介（可选）</span><textarea id="novelSummaryInput" data-novel-summary rows="2" maxlength="500" placeholder="显示在小说卡片上的简介；留空则显示第一章正文开头。">${esc(draft.summary)}</textarea></label>
        <div class="novel-cover-edit">${novelAssetUrl(novelMediaKey("cover", draft.id)) ? `<img src="${esc(novelAssetUrl(novelMediaKey("cover", draft.id)))}" alt="">` : ""}<button type="button" data-novel-image-pick="cover">${novelAssetUrl(novelMediaKey("cover", draft.id)) ? "更换小说封面图" : "上传小说封面图"}</button><button type="button" data-novel-pick-commission="cover">选取稿件</button></div>
      </div>
      <div class="novel-chapters-head">
        <div><strong>章节卡片</strong><small>共 <b id="novelChapterCount">${draft.chapters.length}</b> 章 · 标题与封图，点下方小分段编辑富文本</small></div>
        <button id="novelAddChapterBtn" type="button">＋ 添加章节</button>
      </div>
      <div id="novelChapterList">${draft.chapters.map((chapter, index) => `<section class="novel-chapter-card" data-novel-chapter="${index}">
        <div class="novel-chapter-head">
          <span class="novel-chapter-num">${String(index + 1).padStart(2, "0")}</span>
          <input data-novel-chapter-title="${index}" type="text" maxlength="100" value="${esc(chapter.title)}" placeholder="章节标题" aria-label="第 ${index + 1} 章标题">
          <button type="button" data-novel-image-pick="chapter" data-novel-chapter-index="${index}" title="上传/更换章节卡图片" aria-label="上传第 ${index + 1} 章图片">图</button>
          <button type="button" data-novel-pick-commission="chapter" data-novel-chapter-index="${index}" title="直接选取已有稿件" aria-label="为第 ${index + 1} 章选取稿件">稿</button>
          <button type="button" data-novel-chapter-move="-1" data-novel-chapter-index="${index}" title="上移章节" aria-label="上移第 ${index + 1} 章"${index === 0 ? " disabled" : ""}>↑</button>
          <button type="button" data-novel-chapter-move="1" data-novel-chapter-index="${index}" title="下移章节" aria-label="下移第 ${index + 1} 章"${index === draft.chapters.length - 1 ? " disabled" : ""}>↓</button>
          <button type="button" class="novel-chapter-remove" data-novel-chapter-remove="${index}" title="删除章节" aria-label="删除第 ${index + 1} 章">×</button>
        </div>
        <div class="novel-chapter-sections">${(chapter.sections || []).map((section, si) => `<button type="button" data-novel-section-edit="${index}:${si}">${index + 1}-${si + 1} · ${esc(section.title)}</button>`).join("")}<button type="button" class="add-section" data-novel-section-add="${index}">＋ 小分段</button></div>
        <div class="novel-chapter-foot"><span>${(chapter.sections || []).length} 个小分段</span><small>${(chapter.sections || []).reduce((sum, section) => sum + novelPlainText(section.bodyHtml).replace(/\s+/g, "").length, 0)} 字</small></div>
      </section>`).join("")}</div>`;
    body.scrollTop = 0;
  }

  function openNovelStudio(id = null) {
    if (READ_ONLY_SHARE) { openNovelReader(id); return; }
    const profile = id ? novelProfileById(id) : null;
    if (id && !profile) return;
    novelStudioState.reading = false;
    novelStudioState.isNew = !profile;
    novelStudioState.view = profile ? "chapters" : "editor";
    novelStudioState.chapterIndex = 0;
    novelStudioState.sectionIndex = 0;
    novelStudioState.pendingSectionDelete = false;
    novelStudioState.draft = profile ? deepCloneContent(profile) : normalizeNovelProfile({ title: "新小说", summary: "", category: "连载中", status: "NOVEL", chapters: [{ id: newNovelId("chapter"), title: "第一章", body: "" }] });
    novelStudioState.original = profile ? JSON.stringify(profile) : "";
    novelStudioState.pendingDelete = false;
    novelStudioState.open = true;
    $("#novelStudioLayer").classList.remove("hidden");
    renderNovelStudio();
    if (!READ_ONLY_SHARE) setTimeout(() => { const input = $("#novelTitleInput"); if (input) input.focus(); }, 60);
  }

  function openNovelReader(id) {
    const profile = novelProfileById(id);
    if (!profile) return;
    novelStudioState.reading = true;
    novelStudioState.isNew = false;
    novelStudioState.view = "chapters";
    novelStudioState.chapterIndex = 0;
    novelStudioState.sectionIndex = 0;
    novelStudioState.pendingSectionDelete = false;
    novelStudioState.draft = profile;
    novelStudioState.original = JSON.stringify(profile);
    novelStudioState.pendingDelete = false;
    novelStudioState.open = true;
    $("#novelStudioLayer").classList.remove("hidden");
    renderNovelStudio();
  }

  function novelStudioDirty() {
    return !!novelStudioState.draft && JSON.stringify(novelStudioState.draft) !== novelStudioState.original;
  }

  function closeNovelStudio(force = false) {
    if (!novelStudioState.open) return;
    if (!force && !novelStudioState.reading && novelStudioDirty()) {
      toast("有未保存的小说修改：请先点「保存小说」，或点「取消」放弃修改。");
      return;
    }
    novelStudioState.open = false;
    novelStudioState.reading = false;
    novelStudioState.draft = null;
    novelStudioState.original = "";
    novelStudioState.isNew = false;
    novelStudioState.view = "chapters";
    novelStudioState.chapterIndex = 0;
    novelStudioState.sectionIndex = 0;
    novelStudioState.pendingSectionDelete = false;
    novelStudioState.pendingDelete = false;
    $("#novelStudioLayer").classList.add("hidden");
  }

  function saveNovelStudio() {
    if (READ_ONLY_SHARE || novelStudioState.reading || !novelStudioState.draft) return;
    const draft = deepCloneContent(novelStudioState.draft);
    draft.title = String(draft.title || "").trim() || "未命名小说";
    draft.chapters = (draft.chapters || []).map((chapter, index) => ({ ...normalizeNovelChapter(chapter, index), title: String(chapter.title || "").trim() || `第${index + 1}章` }));
    if (!draft.chapters.length) draft.chapters = [{ id: newNovelId("chapter"), title: "第一章", body: "" }];
    const ready = normalizeNovelProfile(draft, novelProfiles.length);
    const index = novelProfiles.findIndex((item) => item.id === ready.id);
    if (index >= 0) novelProfiles[index] = ready;
    else novelProfiles.push(ready);
    try {
      persistNovelProfiles();
    } catch (e) {
      if (index >= 0) novelProfiles[index] = JSON.parse(novelStudioState.original || "null") || novelProfiles[index];
      else novelProfiles.pop();
      toast("保存小说失败：浏览器本地存储空间可能不足。请缩短正文后重试。");
      return;
    }
    novelStudioState.original = JSON.stringify(ready);
    novelStudioState.draft = ready;
    novelStudioState.isNew = false;
    toast(novelStudioState.reading ? "已保存。" : "小说已保存到本浏览器。");
    closeNovelStudio(true);
    renderNovelCards();
  }

  function deleteNovelProfile() {
    if (novelStudioState.isNew || !novelStudioState.draft) return;
    if (!novelStudioState.pendingDelete) {
      novelStudioState.pendingDelete = true;
      $("#novelStudioDeleteBtn").textContent = "再点一次确认删除";
      return;
    }
    const id = novelStudioState.draft.id;
    novelProfiles = novelProfiles.filter((item) => item.id !== id);
    try { persistNovelProfiles(); } catch (e) {}
    novelStudioState.pendingDelete = false;
    closeNovelStudio(true);
    renderNovelCards();
    toast("已删除这本小说。");
  }

  function updateNovelStudioChrome() {
    const dirty = novelStudioDirty();
    $("#novelStudioStateText").textContent = dirty ? "有未保存的修改" : (novelStudioState.isNew ? "新小说尚未保存" : "已保存，没有未保存的修改");
    $("#novelStudioSaveBtn").disabled = !dirty;
    $("#novelStudioSaveBtn").textContent = novelStudioState.isNew ? "保存新小说" : "保存小说";
    const deleteBtn = $("#novelStudioDeleteBtn");
    deleteBtn.classList.toggle("hidden", novelStudioState.isNew);
    deleteBtn.textContent = novelStudioState.pendingDelete ? "再点一次确认删除" : "删除这本小说";
  }

  function handleNovelStudioInput(event) {
    if (novelStudioState.reading || !novelStudioState.draft) return;
    const draft = novelStudioState.draft;
    const target = event.target;
    if (target.matches("[data-novel-title]")) draft.title = target.value;
    else if (target.matches("[data-novel-summary]")) draft.summary = target.value;
    else if (target.matches("[data-novel-chapter-title]")) {
      const chapter = draft.chapters[Number(target.dataset.novelChapterTitle)];
      if (chapter) chapter.title = target.value;
    } else if (target.matches("[data-novel-chapter-body]")) {
      const index = Number(target.dataset.novelChapterBody);
      const chapter = draft.chapters[index];
      if (chapter) chapter.body = target.value;
      const counter = document.querySelector(`[data-novel-chapter-count="${index}"]`);
      if (counter) counter.textContent = `${String(target.value || "").replace(/\s+/g, "").length} 字`;
    } else return;
    novelStudioState.pendingDelete = false;
    updateNovelStudioChrome();
  }

  function scrollNovelChapterRail(direction) {
    const rail = $(".novel-chapter-carousel");
    if (!rail) return;
    const item = rail.querySelector(".novel-outline-item");
    const step = (item ? item.getBoundingClientRect().width : 240) + 14;
    rail.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  function handleNovelStudioClick(event) {
    const draft = novelStudioState.draft;
    if (!draft) return;
    if (event.target.closest("[data-novel-rail-prev]")) { scrollNovelChapterRail(-1); return; }
    if (event.target.closest("[data-novel-rail-next]")) { scrollNovelChapterRail(1); return; }
    const openChapter = event.target.closest("[data-novel-chapter-open]");
    if (openChapter) {
      novelStudioState.chapterIndex = Number(openChapter.dataset.novelChapterOpen);
      novelStudioState.sectionIndex = 0;
      novelStudioState.view = "sections";
      renderNovelStudio();
      return;
    }
    if (event.target.closest("#novelBackChaptersBtn")) {
      novelStudioState.view = "chapters";
      renderNovelStudio();
      return;
    }
    if (event.target.closest("#novelBackSectionsBtn") || event.target.closest("#novelSectionBackBtn")) {
      novelStudioState.view = "sections";
      renderNovelStudio();
      return;
    }
    const openSection = event.target.closest("[data-novel-section-open]");
    if (openSection) {
      novelStudioState.sectionIndex = Number(openSection.dataset.novelSectionOpen);
      novelStudioState.view = "reader";
      renderNovelStudio();
      return;
    }
    if (event.target.closest("#novelPrevSectionBtn")) {
      novelStudioState.sectionIndex = Math.max(0, novelStudioState.sectionIndex - 1);
      renderNovelStudio();
      return;
    }
    if (event.target.closest("#novelNextSectionBtn")) {
      const sections = draft.chapters[novelStudioState.chapterIndex].sections || [];
      novelStudioState.sectionIndex = Math.min(sections.length - 1, novelStudioState.sectionIndex + 1);
      renderNovelStudio();
      return;
    }
    if (event.target.closest("#novelEditSectionBtn") && !READ_ONLY_SHARE) {
      novelStudioState.pendingSectionDelete = false;
      novelStudioState.view = "sectionEditor";
      renderNovelStudio();
      return;
    }
    if (event.target.closest("#novelSectionCancelBtn")) {
      novelStudioState.view = "sections";
      renderNovelStudio();
      return;
    }
    if (event.target.closest("#novelSectionSaveBtn")) { saveNovelSectionEditor(); return; }
    const sectionDelete = event.target.closest("[data-novel-section-delete]");
    if (sectionDelete) { deleteNovelSection(); return; }
    const editPill = event.target.closest("[data-novel-section-edit]");
    if (editPill && !READ_ONLY_SHARE) {
      const [ci, si] = editPill.dataset.novelSectionEdit.split(":").map(Number);
      novelStudioState.chapterIndex = ci;
      novelStudioState.sectionIndex = si;
      novelStudioState.view = "sectionEditor";
      renderNovelStudio();
      return;
    }
    const addSection = event.target.closest("[data-novel-section-add]");
    if (addSection && !READ_ONLY_SHARE) {
      const ci = Number(addSection.dataset.novelSectionAdd);
      const chapter = draft.chapters[ci];
      const nextNumber = chapter.sections.length + 1;
      chapter.sections.push({ id: newNovelId("section"), title: `${ci + 1}-${nextNumber}`, bodyHtml: "<p><br></p>" });
      novelStudioState.chapterIndex = ci;
      novelStudioState.sectionIndex = chapter.sections.length - 1;
      novelStudioState.view = "sectionEditor";
      renderNovelStudio();
      return;
    }
    const rt = event.target.closest("[data-rt-cmd],[data-rt-block],[data-rt-size],[data-rt-color],[data-rt-highlight]");
    if (rt) {
      const editor = $("#novelRichEditor");
      if (!editor) return;
      editor.focus();
      document.execCommand("styleWithCSS", false, true);
      if (rt.dataset.rtCmd) document.execCommand(rt.dataset.rtCmd, false, null);
      else if (rt.dataset.rtBlock) document.execCommand("formatBlock", false, "<" + rt.dataset.rtBlock + ">");
      else if (rt.dataset.rtSize) document.execCommand("fontSize", false, rt.dataset.rtSize);
      else if (rt.dataset.rtColor) document.execCommand("foreColor", false, rt.dataset.rtColor);
      else if (rt.dataset.rtHighlight) document.execCommand("hiliteColor", false, rt.dataset.rtHighlight);
      editor.focus();
      return;
    }
    const heroCrop = event.target.closest("[data-novel-hero-crop]");
    if (heroCrop) {
      openNovelHeroCrop(Number(heroCrop.dataset.novelHeroCrop));
      return;
    }
    const commissionPick = event.target.closest("[data-novel-pick-commission]");
    if (commissionPick) {
      const kind = commissionPick.dataset.novelPickCommission || "cover";
      const pickChapterIndex = commissionPick.dataset.novelChapterIndex !== undefined ? Number(commissionPick.dataset.novelChapterIndex) : novelStudioState.chapterIndex;
      const pickSectionIndex = commissionPick.dataset.novelSectionIndex !== undefined ? Number(commissionPick.dataset.novelSectionIndex) : novelStudioState.sectionIndex;
      openCommissionPicker((file) => saveNovelImageFile(file, { kind, chapterIndex: pickChapterIndex, sectionIndex: pickSectionIndex }));
      return;
    }
    const imagePick = event.target.closest("[data-novel-image-pick]");
    if (imagePick) {
      const imageChapterIndex = imagePick.dataset.novelChapterIndex !== undefined ? Number(imagePick.dataset.novelChapterIndex) : novelStudioState.chapterIndex;
      const imageSectionIndex = imagePick.dataset.novelSectionIndex !== undefined ? Number(imagePick.dataset.novelSectionIndex) : novelStudioState.sectionIndex;
      novelImageTarget = { kind: imagePick.dataset.novelImagePick, chapterIndex: imageChapterIndex, sectionIndex: imageSectionIndex };
      const input = $("#novelImageFileInput");
      input.value = "";
      input.click();
      return;
    }
    if (event.target.closest("[data-novel-image-remove]")) { removeNovelImage("section"); return; }
    if (event.target.closest("#novelEditFullBtn") && !READ_ONLY_SHARE) {
      const focusIndex = novelStudioState.chapterIndex;
      novelStudioState.view = "editor";
      renderNovelStudio();
      const cards = $$("#novelChapterList .novel-chapter-card");
      const editBody = $("#novelStudioBody");
      if (cards[focusIndex] && editBody) editBody.scrollTop = Math.max(0, cards[focusIndex].offsetTop - 10);
      return;
    }
    if (novelStudioState.reading) return;
    if (event.target.closest("#novelAddChapterBtn")) {
      const ci = draft.chapters.length;
      draft.chapters.push({ id: newNovelId("chapter"), title: `第${ci + 1}章`, summary: "", imageName: "", sections: [{ id: newNovelId("section"), title: `${ci + 1}-1`, bodyHtml: "<p><br></p>" }] });
      renderNovelStudio();
      const cards = $$("#novelChapterList .novel-chapter-card");
      const editBody = $("#novelStudioBody");
      if (cards.length && editBody) editBody.scrollTop = Math.max(0, cards[cards.length - 1].offsetTop - 10);
      return;
    }
    const remove = event.target.closest("[data-novel-chapter-remove]");
    if (remove) {
      if (draft.chapters.length <= 1) { toast("至少保留一章。"); return; }
      draft.chapters.splice(Number(remove.dataset.novelChapterRemove), 1);
      renderNovelStudio();
      return;
    }
    const move = event.target.closest("[data-novel-chapter-move]");
    if (move) {
      const index = Number(move.dataset.novelChapterIndex);
      const target = index + Number(move.dataset.novelChapterMove);
      if (target < 0 || target >= draft.chapters.length) return;
      const chapter = draft.chapters.splice(index, 1)[0];
      draft.chapters.splice(target, 0, chapter);
      renderNovelStudio();
    }
  }

  function syncNovelSectionEditorToDraft() {
    if (novelStudioState.view !== "sectionEditor" || novelStudioState.reading) return;
    const draft = novelStudioState.draft;
    const chapter = draft && draft.chapters[novelStudioState.chapterIndex];
    const section = chapter && chapter.sections[novelStudioState.sectionIndex];
    if (!section) return;
    const title = $("#novelSectionTitleInput");
    const editor = $("#novelRichEditor");
    if (title) section.title = title.value;
    if (editor) section.bodyHtml = sanitizeNovelHtml(editor.innerHTML) || "<p><br></p>";
  }

  function saveNovelSectionEditor() {
    if (READ_ONLY_SHARE || novelStudioState.view !== "sectionEditor") return;
    syncNovelSectionEditorToDraft();
    const draft = deepCloneContent(novelStudioState.draft);
    const ci = novelStudioState.chapterIndex;
    const si = novelStudioState.sectionIndex;
    const section = draft.chapters[ci].sections[si];
    section.title = String(section.title || "").trim() || `${ci + 1}-${si + 1}`;
    const ready = normalizeNovelProfile(draft, novelProfiles.length);
    const index = novelProfiles.findIndex((item) => item.id === ready.id);
    if (index >= 0) novelProfiles[index] = ready; else novelProfiles.push(ready);
    try { persistNovelProfiles(); } catch (e) {
      if (index >= 0) novelProfiles[index] = JSON.parse(novelStudioState.original || "null") || novelProfiles[index]; else novelProfiles.pop();
      toast("保存正文失败：浏览器本地存储空间可能不足。");
      return;
    }
    novelStudioState.draft = ready;
    novelStudioState.original = JSON.stringify(ready);
    novelStudioState.isNew = false;
    novelStudioState.view = "sections";
    renderNovelStudio();
    toast("小分段正文已保存。");
  }

  function deleteNovelSection() {
    if (READ_ONLY_SHARE || novelStudioState.reading) return;
    const draft = novelStudioState.draft;
    const ci = novelStudioState.chapterIndex;
    const si = novelStudioState.sectionIndex;
    const sections = draft.chapters[ci].sections;
    if (!novelStudioState.pendingSectionDelete) {
      novelStudioState.pendingSectionDelete = true;
      const btn = $("[data-novel-section-delete]");
      if (btn) btn.textContent = "再点一次确认删除本段";
      return;
    }
    if (sections.length <= 1) { toast("至少保留一个小分段。"); return; }
    const removed = sections.splice(si, 1)[0];
    mediaDelete(novelMediaKey("section", draft.id, draft.chapters[ci].id, removed.id)).catch(() => {});
    const ready = normalizeNovelProfile(deepCloneContent(draft), novelProfiles.length);
    const index = novelProfiles.findIndex((item) => item.id === ready.id);
    if (index >= 0) novelProfiles[index] = ready; else novelProfiles.push(ready);
    try { persistNovelProfiles(); } catch (e) { toast("删除失败，请稍后重试。"); return; }
    novelStudioState.draft = ready;
    novelStudioState.original = JSON.stringify(ready);
    novelStudioState.isNew = false;
    novelStudioState.pendingSectionDelete = false;
    novelStudioState.sectionIndex = Math.max(0, si - 1);
    novelStudioState.view = "sections";
    renderNovelStudio();
    toast("已删除这个小分段。");
  }

  function novelHeroCropId(draft, chapter) {
    return `novel-hero:${draft.id}:${chapter.id}`;
  }

  function paintNovelHeroCrop() {
    const img = document.querySelector("#novelStudioBody .novel-hero-image");
    const draft = novelStudioState.draft;
    const chapter = draft && draft.chapters && draft.chapters[novelStudioState.chapterIndex];
    if (!img || !chapter || !img.getAttribute("src")) return;
    const url = img.getAttribute("src");
    const chapterId = chapter.id;
    loadImageSize(url).then((size) => {
      const currentDraft = novelStudioState.draft;
      const currentChapter = currentDraft && currentDraft.chapters && currentDraft.chapters[novelStudioState.chapterIndex];
      if (!img.isConnected || img.getAttribute("src") !== url || !currentChapter || currentChapter.id !== chapterId) return;
      const crop = cropFor(novelHeroCropId(currentDraft, currentChapter));
      if (!paintVideoCrop(img, { ...crop, rotation: 0 }, size)) {
        img.style.inset = "0";
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.left = "";
        img.style.top = "";
        img.style.objectFit = "cover";
        img.style.transform = "none";
      }
    }).catch(() => {});
  }

  function openNovelHeroCrop(chapterIndex = novelStudioState.chapterIndex) {
    if (READ_ONLY_SHARE) return;
    const draft = novelStudioState.draft;
    const chapter = draft && draft.chapters && draft.chapters[chapterIndex];
    if (!draft || !chapter) return;
    const url = novelAssetUrl(novelMediaKey("chapter", draft.id, chapter.id));
    if (!url) {
      toast("请先给这一章添加封面图片，再调整取景。");
      return;
    }
    const id = novelHeroCropId(draft, chapter);
    if (!settings.wallpaperCrops[id]) settings.wallpaperCrops[id] = { ...cropDefaultFor(id) };
    novelHeroCropContext = { id, url, novelId: draft.id, chapterId: chapter.id };
    openCropLayer(id).catch(() => {
      novelHeroCropContext = null;
      toast("读取章节封面失败，请重新选择图片。");
    });
  }

  function novelImageCropSpec(target) {
    if (target.kind === "cover") {
      const el = document.querySelector(".novel-card");
      const aspect = el && el.clientHeight ? el.clientWidth / el.clientHeight : 440 / 214;
      return { title: "裁剪小说封面图", aspect, ratioText: "取景框与小说列表封面横幅比例一致 · 可拖动、缩放、旋转" };
    }
    if (target.kind === "chapter") {
      const el = document.querySelector(".novel-outline-card");
      const aspect = el && el.clientHeight ? el.clientWidth / el.clientHeight : 4.6;
      return { title: "裁剪章节卡图片", aspect, ratioText: "取景框与章节卡片的背景显示比例一致 · 可拖动、缩放、旋转" };
    }
    return { title: "裁剪小分段卡图片", aspect: 3.85, ratioText: "取景框与小分段卡片的满幅背景比例一致 · 可拖动、缩放、旋转" };
  }

  async function saveNovelImageFile(file, cropTarget = null, alreadyCropped = false) {
    const target = cropTarget || novelImageTarget;
    if (!cropTarget) novelImageTarget = null;
    if (!file || !target || READ_ONLY_SHARE) return;
    if (!String(file.type || "").startsWith("image/")) { toast("请选择图片文件。"); return; }
    if (file.size > 40 * 1024 * 1024) { toast("图片请控制在 40MB 以内。"); return; }
    if (novelStudioState.view === "sectionEditor") syncNovelSectionEditorToDraft();
    const draft = novelStudioState.draft;
    if (!alreadyCropped) {
      startAssetCrop(file, { ...novelImageCropSpec(target), commit: (cropped) => saveNovelImageFile(cropped, target, true) });
      return;
    }
    const ci = target.chapterIndex ?? novelStudioState.chapterIndex;
    const chapter = draft.chapters[target.kind === "cover" ? 0 : ci];
    let key = "", section = null;
    if (target.kind === "cover") key = novelMediaKey("cover", draft.id);
    else if (target.kind === "chapter") key = novelMediaKey("chapter", draft.id, chapter.id);
    else {
      section = chapter.sections[target.sectionIndex ?? novelStudioState.sectionIndex];
      key = novelMediaKey("section", draft.id, chapter.id, section.id);
    }
    try {
      await mediaPut(key, { blob: file, name: file.name, type: file.type, kind: "image" });
      const old = novelAssetUrls.get(key);
      if (old && old.owned && old.url.startsWith("blob:")) { try { URL.revokeObjectURL(old.url); } catch (e) {} }
      novelAssetUrls.set(key, { url: URL.createObjectURL(file), name: file.name, owned: true });
      if (target.kind === "cover") draft.coverImageName = file.name;
      else if (target.kind === "chapter") chapter.imageName = file.name;
      else if (section) section.imageName = file.name;
      if (novelStudioState.view === "editor") updateNovelStudioChrome();
      toast("图片已保存到本浏览器。");
      renderNovelStudio();
    } catch (e) { toast("保存图片失败：" + (e.message || e)); }
  }

  function removeNovelImage(kind) {
    if (READ_ONLY_SHARE) return;
    if (novelStudioState.view === "sectionEditor") syncNovelSectionEditorToDraft();
    const draft = novelStudioState.draft;
    const chapter = draft.chapters[novelStudioState.chapterIndex];
    const section = chapter.sections[novelStudioState.sectionIndex];
    const key = novelMediaKey(kind, draft.id, chapter.id, section.id);
    mediaDelete(key).catch(() => {});
    const old = novelAssetUrls.get(key);
    if (old && old.owned && old.url.startsWith("blob:")) { try { URL.revokeObjectURL(old.url); } catch (e) {} }
    if (old) novelAssetUrls.delete(key);
    if (section) section.imageName = "";
    renderNovelStudio();
  }

  // Each visit to commissions or the gallery gets a new unbiased Fisher–Yates display order
  // for unpinned items. Pinned items are excluded from that random ranking and stay fixed first.
  function shuffledIdOrder(items) {
    const order = items.map((item) => item.id);
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  function orderedByVisitShuffle(items, order) {
    const positions = new Map();
    order.forEach((id, index) => positions.set(String(id), index));
    // Pinned items: fixed front block in stable pinnedAt order, never touched by the shuffle.
    // Unpinned items: the visit's random ranking. Items newly uploaded during this visit have
    // no rank yet and follow the shuffled set naturally; the next open shuffles them too.
    return items.map((item, index) => ({
      item, index, position: positions.has(String(item.id)) ? positions.get(String(item.id)) : Number.MAX_SAFE_INTEGER
    })).sort((a, b) => {
      const aPinned = a.item.pinned === true;
      const bPinned = b.item.pinned === true;
      if (aPinned !== bPinned) return aPinned ? -1 : 1;
      if (aPinned) return (Number(a.item.pinnedAt) || 0) - (Number(b.item.pinnedAt) || 0) || a.index - b.index;
      return a.position - b.position || a.index - b.index;
    }).map((entry) => entry.item);
  }

  function shuffleCommissionOrder() {
    commissionShuffleOrder = shuffledIdOrder(commissionItems);
  }

  function shuffleGalleryOrder() {
    galleryShuffleOrder = shuffledIdOrder(galleryItems);
  }

  function filteredCards(section) {
    const dynamicCommission = state.section === "commissions" && commissionItems.length > 0;
    let cards = dynamicCommission ? commissionItems.slice() : (Array.isArray(section.cards) ? section.cards.slice() : []);
    if (dynamicCommission) {
      if (commissionTagFilter) cards = cards.filter((item) => (item.tags || []).includes(commissionTagFilter));
    } else if (state.tab && state.tab !== "全部") {
      cards = dynamicCommission
        ? cards.filter((c) => (c.tags || []).includes(state.tab))
        : cards.filter((c) => c.category === state.tab);
    }
    const q = state.query.trim().toLowerCase();
    if (q) {
      cards = cards.filter((c) => (dynamicCommission ? [...(c.tags || []), c.fileName || ""] : [c.title, c.desc, c.meta, c.status, ...(c.tags || [])]).join(" ").toLowerCase().includes(q));
    }
    return dynamicCommission ? orderedByVisitShuffle(cards, commissionShuffleOrder) : cards;
  }

  function commissionPageItems(allCards) {
    if (commissionView !== "pages") return allCards;
    const pages = Math.max(1, Math.ceil(allCards.length / commissionPageSize));
    commissionPage = Math.max(1, Math.min(pages, commissionPage));
    const start = (commissionPage - 1) * commissionPageSize;
    return allCards.slice(start, start + commissionPageSize);
  }

  function currentCommissionVisibleItems() {
    return commissionPageItems(filteredCards(C.sections.commissions));
  }

  function commissionCardMarkup(item) {
    const tags = (item.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join("");
    const selected = commissionSelected.has(item.id);
    const pinned = item.pinned === true;
    const body = tags ? `<span class="commission-body"><span class="tag-list">${tags}</span></span>` : "";
    const checkbox = commissionBatchMode && !READ_ONLY_SHARE
      ? `<label class="commission-select-box" title="选择这张稿件"><input type="checkbox" data-commission-select="${esc(item.id)}"${selected ? " checked" : ""} aria-label="选择这张稿件"><span aria-hidden="true"></span></label>`
      : "";
    const pinControl = READ_ONLY_SHARE
      ? (pinned ? `<span class="commission-pin-static" title="已置顶" aria-label="已置顶稿件">★</span>` : "")
      : `<button class="commission-pin-btn${pinned ? " is-pinned" : ""}" type="button" data-commission-pin="${esc(item.id)}" aria-label="${pinned ? "取消置顶这张稿件" : "置顶这张稿件"}" title="${pinned ? "取消置顶" : "置顶这张稿件"}" aria-pressed="${pinned}">${pinned ? "★" : "☆"}</button>`;
    return `<div class="commission-item${selected ? " is-selected" : ""}${pinned ? " is-pinned" : ""}" data-commission-item="${esc(item.id)}">
      <button class="commission-card" type="button" data-commission-open="${esc(item.id)}" data-commission-id="${esc(item.id)}" aria-label="${esc((item.tags || []).join("、") || "约稿图片")}">
        <span class="commission-photo"><img src="${esc(item.url)}" alt="约稿图片" loading="lazy"></span>
        ${body}
      </button>
      ${checkbox}${pinControl}
    </div>`;
  }

  function cardMarkup(card) {
    const tags = (card.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join("");
    const inner = `
      <div class="card-art"><span>${esc(card.status || "NOTE")}</span></div>
      <div class="card-body">
        <span class="card-status">${esc(card.status || "NOTE")}</span>
        <h2 class="card-title">${esc(card.title)}</h2>
        <p class="card-desc">${esc(card.desc)}</p>
        ${tags ? `<div class="tag-list">${tags}</div>` : ""}
        <span class="card-meta">${esc(card.meta || "")}</span>
      </div>`;
    const cls = `content-card accent-${esc(card.accent || "mint")}${card.href ? " is-link" : ""}`;
    if (card.href) {
      const safeHref = /^(https?:|mailto:|#|\/|\.\/|\.\.\/)/.test(String(card.href)) ? card.href : "#";
      return `<a class="${cls}" href="${esc(safeHref)}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
    }
    return `<button class="${cls}" type="button" data-placeholder="${esc(card.title)}">${inner}</button>`;
  }

  function renderCards() {
    if (!state.section) return;
    if (state.section === "oc") { renderOcMembers(); return; }
    if (state.section === "novels") { renderNovelCards(); return; }
    if (state.section === "gallery") { renderGalleryCards(); return; }
    const section = C.sections[state.section];
    const allCards = filteredCards(section);
    const dynamicCommission = state.section === "commissions" && commissionItems.length > 0;
    const cards = dynamicCommission ? commissionPageItems(allCards) : allCards;
    $("#sectionCount").textContent = dynamicCommission ? `${allCards.length} 张` : `${allCards.length} 条`;
    const container = $("#sectionCards");
    container.className = "section-cards" + (dynamicCommission ? ` commission-masonry commission-view-${commissionView}` : "");
    container.innerHTML = cards.length
      ? (dynamicCommission ? cards.map(commissionCardMarkup).join("") : cards.map(cardMarkup).join(""))
      : `<div class="empty-state"><div class="loading-orbit" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><span>没有找到匹配的内容</span></div>`;
    state.ready = true;
    updateNovelAdminBar();
    if (state.section === "commissions") updateCommissionControls();
  }

  function updateCommissionControls() {
    const active = state.section === "commissions";
    $("#commissionControls").classList.toggle("hidden", !active);
    $("#commissionViewToggle").classList.toggle("hidden", !commissionItems.length);
    $$("#commissionViewToggle [data-commission-view]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.commissionView === commissionView));
    });
    updateCommissionPager();
    updateCommissionBatchState();
    updateCommissionBackTop();
  }

  function updateCommissionPager() {
    const pager = $("#commissionPager");
    if (!pager) return;
    const active = state.section === "commissions" && commissionItems.length > 0 && commissionView === "pages";
    pager.classList.toggle("hidden", !active);
    if (!active) return;
    const allCards = filteredCards(C.sections.commissions);
    const pages = Math.max(1, Math.ceil(allCards.length / commissionPageSize));
    commissionPage = Math.max(1, Math.min(pages, commissionPage));
    $("#commissionPagerCount").textContent = `第 ${commissionPage} / ${pages} 页 · 共 ${allCards.length} 张`;
    $("#commissionPageTotal").textContent = String(pages);
    const input = $("#commissionPageInput");
    input.max = String(pages);
    input.value = String(commissionPage);
    $("#commissionPageSizeSelect").value = String(commissionPageSize);
    const atFirst = commissionPage <= 1;
    const atLast = commissionPage >= pages || !allCards.length;
    $$("#commissionPager [data-commission-page-nav]").forEach((button) => {
      const action = button.dataset.commissionPageNav;
      button.disabled = (action === "first" || action === "prev") ? atFirst : atLast;
    });
  }

  function updateCommissionBackTop() {
    const button = $("#commissionBackTopBtn");
    if (!button) return;
    const content = $("#content");
    const show = state.section === "commissions" && commissionItems.length > 0 && commissionView === "masonry" && content.scrollTop > 140;
    button.classList.toggle("hidden", !show);
  }

  function goCommissionPage(action) {
    if (state.section !== "commissions" || commissionView !== "pages") return;
    const allCards = filteredCards(C.sections.commissions);
    const pages = Math.max(1, Math.ceil(allCards.length / commissionPageSize));
    let next = commissionPage;
    if (action === "first") next = 1;
    else if (action === "prev") next = commissionPage - 1;
    else if (action === "next") next = commissionPage + 1;
    else if (action === "last") next = pages;
    else if (Number.isFinite(Number(action))) next = Number(action);
    commissionPage = Math.max(1, Math.min(pages, next || 1));
    commissionSelected.clear();
    commissionBatchDeleteArmed = false;
    renderCards();
    const content = $("#content");
    if (content.scrollTo) content.scrollTo({ top: 0, behavior: "smooth" }); else content.scrollTop = 0;
  }

  function updateNovelAdminBar() {
    const bar = $("#novelAdminBar");
    if (bar) bar.classList.toggle("hidden", READ_ONLY_SHARE || state.section !== "novels");
  }

  function loadingMarkup() {
    return `<div class="loading-state"><div class="loading-orbit" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><span>Now Loading…</span></div>`;
  }

  function openSection(id) {
    const section = C.sections && C.sections[id];
    if (!section) { toast("这个入口还没有接上内容。"); return; }
    cancelOcArtPlacement();
    closeLayers();
    setMainMenuState(false);
    // Re-draw the display order on every entry so reopening a module never reuses the last shuffle.
    if (id === "commissions") shuffleCommissionOrder();
    else if (id === "gallery") shuffleGalleryOrder();
    state.section = id;
    $("#app").classList.add("subpage-open");
    state.ocId = null;
    state.ocVariantId = null;
    state.ocListScrollTop = 0;
    commissionTagFilter = "";
    commissionFilterOpen = false;
    commissionTagCreatorOpen = false;
    commissionBatchMode = false;
    commissionSelected.clear();
    commissionBatchDeleteArmed = false;
    commissionPage = 1;
    galleryTagFilter = "";
    galleryFilterOpen = false;
    galleryTagCreatorOpen = false;
    galleryBatchMode = false;
    gallerySelected.clear();
    galleryBatchDeleteArmed = false;
    galleryPage = 1;
    state.tab = tabsForSection(id)[0] || "全部";
    state.query = "";
    state.ready = false;
    clearTimeout(state.loadingTimer);
    $("#homeView").classList.add("hidden");
    $("#ocDetailView").classList.add("hidden");
    const view = $("#sectionView");
    view.classList.remove("hidden");
    view.classList.toggle("oc-members-mode", id === "oc");
    view.classList.toggle("novels-mode", id === "novels");
    view.classList.toggle("commissions-mode", id === "commissions");
    view.classList.toggle("gallery-mode", id === "gallery");
    const sectionSettingsMode = id === "oc" ? "oc" : (id === "commissions" ? "commission" : "");
    const sectionSettingsButton = $("#sectionHelp");
    sectionSettingsButton.classList.toggle("hidden", !sectionSettingsMode || READ_ONLY_SHARE);
    sectionSettingsButton.dataset.settingsMode = sectionSettingsMode;
    sectionSettingsButton.title = sectionSettingsMode === "oc" ? "更改 OC 展示页背景" : (sectionSettingsMode === "commission" ? "更改约稿按钮背景图" : "");
    sectionSettingsButton.setAttribute("aria-label", sectionSettingsButton.title || "页面设置");
    view.style.animation = "none";
    void view.offsetWidth;
    view.style.animation = "";
    setText("#sectionEyebrow", section.eyebrow);
    setText("#sectionTitle", section.title);
    setText("#sectionSubtitle", section.subtitle);
    $("#sectionSearch").value = "";
    $("#sectionSearch").placeholder = `搜索${section.title || "当前页面"}…`;
    $("#sectionCount").textContent = "正在加载…";
    $("#sectionCards").className = "section-cards";
    $("#sectionCards").innerHTML = loadingMarkup();
    renderTabs(section);
    updateCommissionControls();
    updateGalleryControls();
    updateNovelAdminBar();
    $("#content").scrollTop = 0;
    document.title = `${section.title || "页面"}｜${C.site.name}`;
    state.loadingTimer = setTimeout(() => {
      if (state.section === id) renderCards();
    }, 420);
  }

  function layerIsOpen() {
    return !$("#clockLayer").classList.contains("hidden") || !$("#galleryCategoryLayer").classList.contains("hidden") || !$("#quickPanelLayer").classList.contains("hidden") || !$("#settingsLayer").classList.contains("hidden") || !$("#commissionUploadLayer").classList.contains("hidden") || !$("#commissionDetailLayer").classList.contains("hidden") || !$("#galleryUploadLayer").classList.contains("hidden") || !$("#galleryDetailLayer").classList.contains("hidden") || !$("#commissionPickLayer").classList.contains("hidden") || !$("#musicLayer").classList.contains("hidden") || !$("#contentEditorLayer").classList.contains("hidden") || !$("#ocEditorLayer").classList.contains("hidden") || !$("#novelStudioLayer").classList.contains("hidden");
  }

  function closeLayers() {
    const hadSettings = !$("#settingsLayer").classList.contains("hidden");
    if (!$("#clockLayer").classList.contains("hidden")) closeClockPicker();
    if (!$("#galleryCategoryLayer").classList.contains("hidden")) closeGalleryCategoryManager();
    if (!$("#contentEditorLayer").classList.contains("hidden")) closeContentEditorImmediately();
    if (!$("#ocEditorLayer").classList.contains("hidden")) closeOcEditorImmediately();
    if (!$("#novelStudioLayer").classList.contains("hidden")) closeNovelStudio(true);
    $("#quickPanelLayer").classList.add("hidden");
    $("#settingsLayer").classList.add("hidden");
    if (!$("#commissionUploadLayer").classList.contains("hidden")) closeCommissionUpload();
    if (!$("#commissionDetailLayer").classList.contains("hidden")) closeCommissionDetail();
    if (!$("#galleryUploadLayer").classList.contains("hidden")) closeGalleryUpload();
    if (!$("#galleryDetailLayer").classList.contains("hidden")) closeGalleryDetail();
    if (!$("#commissionPickLayer").classList.contains("hidden")) closeCommissionPicker();
    if (!$("#musicLayer").classList.contains("hidden")) closeMusicPlayer();
    if (hadSettings) drawWallpaper(settings.wallpaper);
  }

  function setMainMenuState(open) {
    const shouldOpen = !!open;
    const menu = $("#homeMenu");
    const host = $("#subpageMenuHost");
    const overSubpage = shouldOpen && !!host;
    if (overSubpage) {
      if (menu.parentElement !== host) host.appendChild(menu);
      host.classList.remove("hidden");
    } else if (host) {
      host.classList.add("hidden");
      if (menu.parentElement !== $("#homeView")) $("#homeView").appendChild(menu);
    }
    state.menuOpen = shouldOpen;
    $("#app").classList.toggle("menu-over-subpage", overSubpage);
    $("#app").classList.toggle("menu-open", shouldOpen);
    $("#menuScrim").classList.toggle("hidden", !shouldOpen);
    const button = $("#navMenu");
    const nav = $("#bottomNav");
    nav.classList.toggle("menu-open", shouldOpen);
    button.setAttribute("aria-expanded", String(shouldOpen));
    button.setAttribute("aria-label", shouldOpen ? "关闭主菜单" : "打开主菜单");
    button.title = shouldOpen ? "关闭主菜单" : "主菜单";
    if (shouldOpen) drawCommissionArt();
  }

  function goHome() {
    cancelOcArtPlacement();
    closeLayers();
    setMainMenuState(false);
    clearTimeout(state.loadingTimer);
    state.section = null;
    $("#app").classList.remove("subpage-open");
    state.ocId = null;
    state.ocVariantId = null;
    state.ocListScrollTop = 0;
    state.ready = false;
    $("#sectionView").classList.add("hidden");
    $("#sectionView").classList.remove("oc-members-mode");
    $("#ocDetailView").classList.add("hidden");
    $("#homeView").classList.remove("hidden");
    $("#content").scrollTop = 0;
    document.title = C.meta.title || C.site.name;
  }

  function goBack() {
    if (ocArtPlacement) { cancelOcArtPlacement(); return; }
    if (!$("#clockLayer").classList.contains("hidden")) { closeClockPicker(); return; }
    if (!$("#galleryCategoryLayer").classList.contains("hidden")) { closeGalleryCategoryManager(); return; }
    if (!$("#quickPanelLayer").classList.contains("hidden")) { closeLayers(); return; }
    if (state.menuOpen) { setMainMenuState(false); return; }
    if (!$("#commissionPickLayer").classList.contains("hidden")) { closeCommissionPicker(); return; }
    if (!$("#novelStudioLayer").classList.contains("hidden")) { closeNovelStudio(); return; }
    if (!$("#ocEditorLayer").classList.contains("hidden")) { requestCloseOcEditor(); return; }
    if (!$("#contentEditorLayer").classList.contains("hidden")) { requestCloseEditor(); return; }
    if (layerIsOpen()) { closeLayers(); return; }
    if (state.menuOpen) { setMainMenuState(false); return; }
    if (state.ocId) { closeOcDetail(); return; }
    if (state.section) { goHome(); return; }
    toast("已经回到主页啦。");
  }

  function openQuickPanel() {
    closeLayers();
    $("#quickPanelLayer").classList.remove("hidden");
  }

  function toggleMainMenu() {
    if (ocArtPlacement) cancelOcArtPlacement();
    if (state.menuOpen) {
      setMainMenuState(false);
      return;
    }
    const keepCurrentDetail = !$("#novelStudioLayer").classList.contains("hidden") || !$("#commissionDetailLayer").classList.contains("hidden");
    if (!keepCurrentDetail) closeLayers();
    setMainMenuState(true);
    if (!state.section) $("#content").scrollTop = 0;
  }

  function openSettings(mode = "home") {
    closeLayers();
    const focus = mode === "oc" || mode === "commission" ? mode : "home";
    const layer = $("#settingsLayer");
    layer.classList.toggle("settings-focus-page", focus !== "home");
    layer.classList.toggle("settings-focus-oc", focus === "oc");
    layer.classList.toggle("settings-focus-commission", focus === "commission");
    $("#settingsHeading").textContent = focus === "oc" ? "OC 展示页背景" : (focus === "commission" ? "约稿按钮背景图" : "首页设置");
    $("#settingsCancel").textContent = focus === "home" ? "取消" : "关闭";
    $("#wallpaperSelect").value = settings.wallpaper;
    syncDraftWallpaper(settings.wallpaper);
    $("#showClockInput").checked = !!settings.showClock;
    $("#showGreetingInput").checked = !!settings.showGreeting;
    $("#showWallpaperGrainInput").checked = settings.showWallpaperGrain !== false;
    updateCommissionArtControls();
    updateOcSharedBackgroundControls();
    $("#wallpaperEngineStatus").textContent = "Wallpaper Engine：检测中…";
    if (!READ_ONLY_SHARE) refreshWallpaperEngineInfo();
    renderThemeAssetControls();
    layer.classList.remove("hidden");
    const body = layer.querySelector(".modal-body");
    if (body) body.scrollTop = 0;
  }

  function renderThemeAssetControls() {
    const container = $("#themeAssetControls");
    if (!container) return;
    const gacha = (C.promos || []).find((promo) => promo.layout === "gacha") || {};
    const rows = C.wallpapers.map((wall) => {
      const key = presetWallpaperThemeKey(wall.id);
      const asset = themeAssetFor(key);
      const isVideo = asset && asset.kind === "video";
      const background = asset && !isVideo
        ? `url("${asset.url}")`
        : (isVideo ? "linear-gradient(135deg,#344b7a,#7798d1)" : (wall.gradient || "#dce8f2"));
      const isGraduation = wall.id === "graduation";
      const detail = asset
        ? (isVideo ? "默认视频 · 已应用" : "默认图片 · 已应用")
        : (isGraduation ? "默认占位 · 可上传视频（MP4 / WebM）" : "默认占位 · 可上传图片");
      return { key, title: wall.name, detail, background, custom: !!asset, reset: false, video: isGraduation, canCrop: isVideo, label: isGraduation ? (asset ? "更换视频/图片" : "上传视频/图片") : (asset ? "更换" : "上传") };
    });
    const leftAsset = themeAssetFor(GACHA_LEFT_THEME_KEY);
    const rightAsset = themeAssetFor(GACHA_RIGHT_THEME_KEY);
    rows.push({
      key: GACHA_LEFT_THEME_KEY, title: "游戏模式 · 左按钮图片",
      detail: leftAsset ? "已设置为自定义图片" : "使用默认舞台渐变",
      background: leftAsset ? `url("${leftAsset.url}")` : "linear-gradient(125deg,#57a9eb,#70c8ee,#c9e996,#f3ed8e)", custom: !!leftAsset, reset: true, label: leftAsset ? "更换" : "上传",
    });
    rows.push({
      key: GACHA_RIGHT_THEME_KEY, title: "游戏模式 · 右按钮图片",
      detail: rightAsset ? "已设置为自定义图片" : "使用默认角色图",
      background: rightAsset ? `url("${rightAsset.url}")` : (gacha.art ? `url("${gacha.art}")` : "linear-gradient(130deg,#636fdf,#7665d7,#6699e0)"), custom: !!rightAsset, reset: true, label: rightAsset ? "更换" : "上传",
    });
    container.innerHTML = rows.map((row) => `<div class="theme-asset-row" data-theme-asset-row="${esc(row.key)}">
      <span class="theme-asset-thumb" style="background:${esc(row.background)}" aria-hidden="true"></span>
      <span class="theme-asset-copy"><strong>${esc(row.title)}</strong><small>${esc(row.detail)}</small></span>
      <span class="theme-asset-actions">
        <button type="button" data-theme-asset-pick="${esc(row.key)}"${row.video ? ' data-theme-asset-video="1"' : ""}>${row.label}</button>
        ${row.canCrop ? `<button type="button" data-theme-asset-crop="${esc(row.key)}">裁剪视频</button>` : ""}
        <button type="button" data-theme-asset-pick-commission="${esc(row.key)}">选取稿件</button>
        ${row.reset && row.custom ? `<button type="button" data-theme-asset-reset="${esc(row.key)}">恢复默认</button>` : ""}
      </span>
    </div>`).join("");
  }

  function themeCropSpec(key) {
    if (key.startsWith("theme:wallpaper:")) {
      const phoneWidth = ($("#app") && $("#app").clientWidth) || 424;
      const aspect = phoneWidth / 760;
      return {
        title: "裁剪预设壁纸",
        aspect,
        ratioText: `裁剪范围是状态栏下方到菜单之间的壁纸显示区域（${phoneWidth} : 760）· 可拖动、缩放、旋转`,
      };
    }
    // The home menu is display:none while settings is open, so measure from the phone's fixed layout
    // (424px desktop frame / 100vw mobile) instead of querying hidden elements.
    const phoneWidth = ($("#app") && $("#app").clientWidth) || 424;
    const modeWidth = Math.max(240, phoneWidth - 89);
    const isLeft = key === GACHA_LEFT_THEME_KEY;
    // Crop to the bounding area of each stair-stepped image button.
    const cropAspect = isLeft ? (modeWidth * 0.46) / 68 : (modeWidth * 0.465) / 68;
    return {
      title: isLeft ? "裁剪游戏模式左按钮图片" : "裁剪游戏模式右按钮图片",
      aspect: cropAspect,
      ratioText: `${isLeft ? "左侧宽扁舞台按钮" : "右侧横向角色按钮"}的阶梯异形取景范围（约 ${cropAspect.toFixed(2)} : 1）· 可拖动、缩放、旋转`,
      shape: isLeft ? "gacha-left" : "gacha-right",
    };
  }

  async function saveThemeAssetFile(file, cropKey = "", alreadyCropped = false) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能修改背景。"); return; }
    const key = cropKey || themeAssetPickKey;
    if (!cropKey) themeAssetPickKey = "";
    if (!file || !key) return;
    const isImage = String(file.type || "").startsWith("image/") || /\.(png|jpe?g|webp|gif|avif)$/i.test(file.name || "");
    const isVideo = String(file.type || "").startsWith("video/") || /\.(mp4|webm|mov)$/i.test(file.name || "");
    const graduationKey = presetWallpaperThemeKey("graduation");
    if (isVideo && key !== graduationKey) { toast("只有「103毕业」档位可以上传视频。"); return; }
    if (isVideo && key === graduationKey) {
      const ext = /webm/i.test(file.type + file.name) ? "webm" : (/quicktime|\.mov$/i.test(file.type + file.name) ? "mov" : "mp4");
      const canonical = `103毕业.${ext}`;
      try {
        await mediaPut(key, { blob: file, name: canonical, type: file.type || "video/mp4", kind: "video" });
        const old = themeAssets.get(key);
        if (old && old.owned && old.url.startsWith("blob:")) { try { URL.revokeObjectURL(old.url); } catch (e) {} }
        themeAssets.set(key, { url: URL.createObjectURL(file), name: canonical, owned: true, kind: "video", type: file.type || "video/mp4" });
        settings.wallpaperCrops[key] = { ...cropDefaultFor(key) };
        persistSettings();
        renderThemeAssetControls();
        if (settings.wallpaper === "graduation") applySettings();
        toast("「103毕业」默认视频已更新。发布游客站后会一起导出。");
        openCropLayer(key).catch(() => toast("视频已保存，但裁剪预览打开失败。"));
      } catch (e) { toast("保存视频失败：" + (e.message || e)); }
      return;
    }
    if (!isImage) { toast("请选择一张图片（PNG / JPG / WebP / GIF）；只有 103毕业 档位可上传视频。"); return; }
    if (file.size > 80 * 1024 * 1024) { toast("图片太大了，请控制在 80MB 以内。"); return; }
    if (!alreadyCropped) {
      startAssetCrop(file, { ...themeCropSpec(key), commit: (cropped) => saveThemeAssetFile(cropped, key, true) });
      return;
    }
    try {
      const wall = C.wallpapers.find((item) => presetWallpaperThemeKey(item.id) === key);
      const ext = /png/i.test(file.type) ? "png" : (/webp/i.test(file.type) ? "webp" : (/gif/i.test(file.type) ? "gif" : "jpg"));
      const canonicalName = wall ? `${wall.name}.${ext}` : (key === GACHA_LEFT_THEME_KEY ? `游戏模式左按钮.${ext}` : `游戏模式右按钮.${ext}`);
      await mediaPut(key, { blob: file, name: canonicalName, type: file.type || "image/png", kind: "image" });
      const old = themeAssets.get(key);
      if (old && old.owned && old.url.startsWith("blob:")) { try { URL.revokeObjectURL(old.url); } catch (e) {} }
      themeAssets.set(key, { url: URL.createObjectURL(file), name: canonicalName, owned: true, kind: "image", type: file.type || "image/png" });
      renderThemeAssetControls();
      applyGachaTheme();
      if (key.startsWith("theme:wallpaper:") && settings.wallpaper === key.slice("theme:wallpaper:".length)) applySettings();
      toast("本地背景图已更新。发布游客站后会一起导出。");
    } catch (e) {
      toast("保存背景图失败：" + (e.message || e));
    }
  }

  async function resetThemeAsset(key) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能修改背景。"); return; }
    try {
      await mediaDelete(key);
      const old = themeAssets.get(key);
      if (old && old.owned && old.url.startsWith("blob:")) { try { URL.revokeObjectURL(old.url); } catch (e) {} }
      themeAssets.delete(key);
      if (settings.wallpaperCrops && settings.wallpaperCrops[key]) {
        delete settings.wallpaperCrops[key];
        persistSettings();
      }
      renderThemeAssetControls();
      applyGachaTheme();
      if (key.startsWith("theme:wallpaper:") && settings.wallpaper === key.slice("theme:wallpaper:".length)) applySettings();
      toast("已恢复默认背景。");
    } catch (e) {
      toast("恢复默认背景失败：" + (e.message || e));
    }
  }

  function deepCloneContent(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function editorPathSet(root, path, value) {
    const parts = String(path || "").split(".");
    if (!parts.length) return;
    let target = root;
    for (let index = 0; index < parts.length - 1; index++) {
      const key = parts[index];
      if (target[key] == null || typeof target[key] !== "object") target[key] = /^\d+$/.test(parts[index + 1]) ? [] : {};
      target = target[key];
    }
    target[parts[parts.length - 1]] = value;
  }

  function editorIsDirty() {
    return !!(editorState.base && editorState.draft && JSON.stringify(editorState.base) !== JSON.stringify(editorState.draft));
  }

  function editorUsesCategory(sectionId) {
    return sectionId !== "oc" && sectionId !== "commissions";
  }

  function editorSectionIds(draft) {
    const ids = EDITOR_SECTION_ORDER.filter((id) => draft.sections && draft.sections[id] && id !== "oc" && id !== "novels");
    Object.keys((draft && draft.sections) || {}).forEach((id) => { if (id !== "oc" && id !== "novels" && !ids.includes(id)) ids.push(id); });
    return ids;
  }

  function editorField(label, path, value, options = {}) {
    const {
      hint = "", maxLength = 100, multiline = false, rows = 2, placeholder = "",
      kind = "", min, max, step, list = "",
    } = options;
    const attrs = [`data-editor-path="${esc(path)}"`];
    if (kind) attrs.push(`data-editor-kind="${esc(kind)}"`);
    if (maxLength) attrs.push(`maxlength="${Number(maxLength)}"`);
    if (placeholder) attrs.push(`placeholder="${esc(placeholder)}"`);
    if (min !== undefined) attrs.push(`min="${esc(min)}"`);
    if (max !== undefined) attrs.push(`max="${esc(max)}"`);
    if (step !== undefined) attrs.push(`step="${esc(step)}"`);
    if (list) attrs.push(`list="${esc(list)}"`);
    const display = kind === "tags" ? (Array.isArray(value) ? value.join(", ") : "") : (value ?? "");
    let control;
    if (multiline) {
      control = `<textarea ${attrs.join(" ")} rows="${Number(rows)}" spellcheck="false">${esc(display)}</textarea>`;
    } else {
      const inputType = kind === "number" ? "number" : "text";
      control = `<input ${attrs.join(" ")} type="${inputType}" value="${esc(display)}" autocomplete="off" spellcheck="false">`;
    }
    return `<label class="editor-field"><span>${esc(label)}</span>${control}${hint ? `<small>${esc(hint)}</small>` : ""}</label>`;
  }

  function editorAccentField(path, value) {
    const options = EDITOR_ACCENTS.map(([key, label]) => `<option value="${esc(key)}"${key === value ? " selected" : ""}>${esc(label)}</option>`).join("");
    return `<label class="editor-field"><span>卡片配色</span><select data-editor-path="${esc(path)}">${options}</select></label>`;
  }

  function editorSiteMarkup(draft) {
    return `
      <div class="editor-group">
        <h3>浏览器标题</h3>
        ${editorField("网页标题", "meta.title", draft.meta.title, { maxLength: 100, hint: "显示在浏览器标签页和搜索结果标题里。" })}
        ${editorField("站点描述", "meta.description", draft.meta.description, { multiline: true, rows: 2, maxLength: 240, hint: "给浏览器和分享卡片用的简介。" })}
      </div>
      <div class="editor-group">
        <h3>站点标识</h3>
        ${editorField("顶部站名", "site.name", draft.site.name, { maxLength: 20 })}
        <div class="editor-grid">
          ${editorField("左上角标签", "site.homeBadge", draft.site.homeBadge, { maxLength: 12 })}
          ${editorField("左上角编号", "site.homeNumber", draft.site.homeNumber, { maxLength: 6 })}
          ${editorField("右上角计数", "site.counter", draft.site.counter, { maxLength: 8 })}
        </div>
        ${editorField("首页简介", "site.bio", draft.site.bio, { multiline: true, rows: 2, maxLength: 100, hint: "显示在首页主面板底部；可在外观设置里隐藏。" })}
      </div>
      <p class="editor-scope-note">这里只改 site、meta 中会显示在页面上的文案。保存后会立刻重新渲染当前页面，原有的壁纸、BGM、稿件、时钟等设置不受影响。</p>`;
  }

  function editorHomeMarkup(draft) {
    const primary = draft.hero.primary;
    const secondary = draft.hero.secondary;
    const commissionIndex = draft.promos.findIndex((promo) => promo.layout === "commission");
    const gachaIndex = draft.promos.findIndex((promo) => promo.layout === "gacha");
    const commission = commissionIndex >= 0 ? draft.promos[commissionIndex] : null;
    const gacha = gachaIndex >= 0 ? draft.promos[gachaIndex] : null;
    const stamina = draft.stamina || {};
    const heroFields = (prefix, item) => `
      ${editorField("英文小标题", `${prefix}.kicker`, item.kicker, { maxLength: 36 })}
      ${editorField("入口标题", `${prefix}.title`, item.title, { maxLength: 18 })}
      ${editorField("入口说明", `${prefix}.hint`, item.hint, { maxLength: 48 })}`;
    const shortcutFields = draft.shortcuts.map((item, index) => editorField(`宫格 ${index + 1}`, `shortcuts.${index}.label`, item.label, { maxLength: 16 })).join("");
    const quickFields = draft.quickPanel.map((item, index) => editorField(`快捷 ${index + 1}`, `quickPanel.${index}.label`, item.label, { maxLength: 16 })).join("");
    return `
      <div class="editor-group">
        <h3>绿色主入口</h3>
        ${heroFields("hero.primary", primary)}
      </div>
      <div class="editor-group">
        <h3>橙色小说入口</h3>
        ${heroFields("hero.secondary", secondary)}
      </div>
      ${commission ? `<div class="editor-group">
        <h3>约稿展示大横幅</h3>
        <div class="editor-grid">
          ${editorField("英文眉题", `promos.${commissionIndex}.eyebrow`, commission.eyebrow, { maxLength: 40 })}
          ${editorField("角标", `promos.${commissionIndex}.badge`, commission.badge, { maxLength: 24 })}
        </div>
        ${editorField("横幅标题", `promos.${commissionIndex}.title`, commission.title, { maxLength: 20 })}
        ${editorField("横幅说明", `promos.${commissionIndex}.text`, commission.text, { maxLength: 80 })}
      </div>` : ""}
      ${gacha ? `<div class="editor-group">
        <h3>抽卡占位模块</h3>
        <div class="editor-grid">
          ${editorField("抽卡标题", `promos.${gachaIndex}.title`, gacha.title, { maxLength: 12 })}
          ${editorField("丝带文字", `promos.${gachaIndex}.ribbon`, gacha.ribbon, { maxLength: 32 })}
          ${editorField("右侧图角标", `promos.${gachaIndex}.artLabel`, gacha.artLabel, { maxLength: 24 })}
          ${editorField("体力标签", "stamina.label", stamina.label, { maxLength: 20 })}
        </div>
        <div class="editor-grid">
          ${editorField("体力数值文字", "stamina.value", stamina.value, { maxLength: 24 })}
          ${editorField("体力百分比", "stamina.percent", stamina.percent, { kind: "number", min: 0, max: 100, step: 1 })}
        </div>
        ${editorField("点击占位提示", `promos.${gachaIndex}.placeholderText`, gacha.placeholderText, { maxLength: 100 })}
      </div>` : ""}
      <div class="editor-group">
        <h3>八宫格按钮文字</h3>
        <div class="editor-grid editor-label-grid">${shortcutFields}</div>
      </div>
      <div class="editor-group">
        <h3>更多快捷面板</h3>
        <div class="editor-grid">${quickFields}</div>
        <p class="editor-help">只改显示文字；入口指向、图标和位置保持不变，避免误改导航结构。</p>
      </div>`;
  }

  function editorCardMarkup(card, index, sectionId) {
    const prefix = `sections.${sectionId}.cards.${index}`;
    const open = editorState.expandedCard === index;
    const usesCategory = editorUsesCategory(sectionId);
    const statusField = editorField("状态角标", `${prefix}.status`, card.status, { maxLength: 16, hint: "例如 NEW、SAMPLE、连载中。" });
    const categoryField = usesCategory
      ? editorField("所属分类", `${prefix}.category`, card.category, { maxLength: 24, list: "editorCategoryOptions", hint: "改名或新增会自动整理顶部分类标签。" })
      : "";
    return `<div class="editor-card${open ? " is-open" : ""}" data-editor-card-index="${index}">
      <div class="editor-card-head">
        <button class="editor-card-toggle" type="button" data-editor-card-toggle="${index}" aria-expanded="${open}">
          <span class="editor-card-num">${String(index + 1).padStart(2, "0")}</span>
          <span class="editor-card-title">${esc(card.title || "未命名卡片")}</span>
          <span class="editor-card-caret" aria-hidden="true">▾</span>
        </button>
        <div class="editor-card-tools">
          <button type="button" data-editor-card-move="-1" data-editor-card-index="${index}" aria-label="上移卡片" title="上移"${index === 0 ? " disabled" : ""}>↑</button>
          <button type="button" data-editor-card-move="1" data-editor-card-index="${index}" aria-label="下移卡片" title="下移"${index === editorState.draft.sections[sectionId].cards.length - 1 ? " disabled" : ""}>↓</button>
          <button class="editor-card-remove" type="button" data-editor-card-remove="${index}" aria-label="删除卡片" title="从草稿移除">×</button>
        </div>
      </div>
      ${open ? `<div class="editor-card-body">
        ${editorField("卡片标题", `${prefix}.title`, card.title, { maxLength: 50 })}
        ${editorField("简介 / 摘要", `${prefix}.desc`, card.desc, { multiline: true, rows: 3, maxLength: 300 })}
        ${usesCategory ? `<div class="editor-grid">${categoryField}${statusField}</div>` : statusField}
        <div class="editor-grid">
          ${editorAccentField(`${prefix}.accent`, card.accent)}
          ${editorField("底部小字", `${prefix}.meta`, card.meta, { maxLength: 60, hint: "例如日期、章节或占位标识。" })}
        </div>
        ${editorField("标签", `${prefix}.tags`, card.tags, { kind: "tags", maxLength: 180, hint: "用中文或英文逗号分隔；会显示在卡片底部并用在搜索里。" })}
        ${editorField("卡片链接", `${prefix}.href`, card.href, { maxLength: 500, placeholder: "留空则显示占位提示", hint: "支持 http(s)://、mailto: 或站内相对路径；留空时点击卡片只弹出占位提示。" })}
      </div>` : ""}
    </div>`;
  }

  function editorSectionsMarkup(draft) {
    const ids = editorSectionIds(draft);
    if (!ids.length) return `<div class="editor-placeholder is-error"><strong>没有可编辑的页面配置</strong></div>`;
    if (!ids.includes(editorState.sectionId)) editorState.sectionId = ids[0];
    const sectionId = editorState.sectionId;
    const section = draft.sections[sectionId];
    const cards = Array.isArray(section.cards) ? section.cards : [];
    if (editorState.expandedCard != null && (editorState.expandedCard < 0 || editorState.expandedCard >= cards.length)) {
      editorState.expandedCard = cards.length ? 0 : null;
    }
    const usesCategory = editorUsesCategory(sectionId);
    const categoryOptions = (section.tabs || []).filter((tab) => tab !== "全部")
      .map((tab) => `<option value="${esc(tab)}"></option>`).join("");
    const pills = ids.map((id) => {
      const item = draft.sections[id] || {};
      return `<button type="button" class="${id === sectionId ? "is-active" : ""}" data-editor-section="${esc(id)}" aria-pressed="${id === sectionId}">${esc(item.title || id)}</button>`;
    }).join("");
    const tabsSummary = usesCategory
      ? `<p class="editor-help">顶部分类会按卡片自动整理。当前：${esc((section.tabs || []).join(" / ") || "无")}</p>`
      : `<p class="editor-help">这个页面的顶部分类由固定逻辑或上传稿件动态生成；在这里增删卡片不会改动展示模板。</p>`;
    return `
      <div class="editor-section-pills" role="group" aria-label="选择要编辑的页面">${pills}</div>
      <div class="editor-group">
        <h3>${esc(section.title || sectionId)} · 页头文案</h3>
        <div class="editor-grid">
          ${editorField("英文眉题", `sections.${sectionId}.eyebrow`, section.eyebrow, { maxLength: 40 })}
          ${editorField("页面标题", `sections.${sectionId}.title`, section.title, { maxLength: 24 })}
        </div>
        ${editorField("页面说明", `sections.${sectionId}.subtitle`, section.subtitle, { multiline: true, rows: 2, maxLength: 120 })}
      </div>
      <div class="editor-cards-head">
        <div><strong>卡片</strong><small>共 ${cards.length} 张 · 改动先留在草稿里，保存后才写入站点</small></div>
        <button class="editor-add-card" id="editorAddCard" type="button">＋ 添加卡片</button>
      </div>
      <datalist id="editorCategoryOptions">${categoryOptions}</datalist>
      ${tabsSummary}
      <div class="editor-card-list">
        ${cards.length ? cards.map((card, index) => editorCardMarkup(card, index, sectionId)).join("") : `<div class="editor-cards-empty">这个页面还没有卡片。点右上角「添加卡片」开始写第一张。</div>`}
      </div>`;
  }

  function updateEditorChrome() {
    const ready = editorState.status === "ready";
    const dirty = ready && editorIsDirty();
    const saving = editorState.saving;
    $$("#editorTabs [data-editor-tab]").forEach((button) => {
      const active = button.dataset.editorTab === editorState.activeTab;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      button.disabled = !ready || saving;
    });
    $("#editorTabs").classList.toggle("is-disabled", !ready || saving);
    $("#editorSaveBtn").disabled = !ready || !dirty || saving;
    $("#editorSaveBtn").textContent = saving ? "正在保存…" : "保存到站点";
    $("#editorDiscardBtn").disabled = !ready || !dirty || saving;
    const stateText = $("#editorStateText");
    let text = "已是最新版本";
    let stateClass = " is-saved";
    if (editorState.status === "loading") { text = "正在读取本地内容…"; stateClass = ""; }
    else if (editorState.status === "error") { text = "暂时无法编辑"; stateClass = " is-error"; }
    else if (saving) { text = "正在保存到 content.js…"; stateClass = " is-dirty"; }
    else if (dirty) { text = "有未保存的修改"; stateClass = " is-dirty"; }
    stateText.textContent = text;
    stateText.className = "editor-state-text" + stateClass;
    const message = $("#editorMessage");
    const showMessage = ready && !!editorState.error;
    message.textContent = showMessage ? editorState.error : "";
    message.classList.toggle("hidden", !showMessage);
  }

  function renderEditor() {
    const body = $("#editorBody");
    if (editorState.status === "loading") {
      body.innerHTML = `<div class="editor-placeholder"><div class="editor-loading-mark">…</div><strong>正在读取本地 content.js…</strong><p>只读取站点与首页文案，不会动图片、壁纸和音乐。</p></div>`;
    } else if (editorState.status === "error") {
      body.innerHTML = `<div class="editor-placeholder is-error"><div class="editor-placeholder-icon">!</div><strong>暂时不能编辑站内内容</strong><p>${esc(editorState.error || "没有读取到内容。")}</p><p class="editor-error-tip">请确认已在站点目录运行本地服务 server.py，并通过 http://127.0.0.1:7888/ 打开。直接双击 index.html 可以浏览，但不能把修改写回 content.js。</p><button id="editorRetryBtn" type="button">重新读取</button></div>`;
    } else if (editorState.activeTab === "home") {
      body.innerHTML = editorHomeMarkup(editorState.draft);
    } else {
      body.innerHTML = editorSiteMarkup(editorState.draft);
    }
    updateEditorChrome();
  }

  function applyContentToSite(nextContent) {
    const fresh = deepCloneContent(nextContent);
    Object.keys(C).forEach((key) => { delete C[key]; });
    Object.assign(C, fresh);
    renderStatic();
    if (state.ocId) { renderOcDetail(); return; }
    if (state.section && C.sections && C.sections[state.section]) {
      const section = C.sections[state.section];
      setText("#sectionEyebrow", section.eyebrow);
      setText("#sectionTitle", section.title);
      setText("#sectionSubtitle", section.subtitle);
      $("#sectionSearch").placeholder = `搜索${section.title || "当前页面"}…`;
      renderTabs(section);
      if (state.ready) renderCards();
      updateCommissionControls();
      document.title = `${section.title || "页面"}｜${C.site.name}`;
    } else {
      document.title = C.meta.title || C.site.name;
    }
  }

  async function openContentEditor(options = {}) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能修改站点。"); return; }
    closeLayers();
    const requestId = ++editorState.requestId;
    editorState.status = "loading";
    editorState.base = null;
    editorState.draft = null;
    editorState.revision = "";
    editorState.activeTab = options.tab === "home" ? "home" : "site";
    editorState.sectionId = options.sectionId || "notes";
    editorState.expandedCard = 0;
    editorState.addCardOnReady = options.addCard === true;
    editorState.saving = false;
    editorState.error = "";
    editorState.conflict = false;
    $("#contentEditorLayer").classList.remove("hidden");
    $("#editorBody").scrollTop = 0;
    renderEditor();
    try {
      const res = await fetch("/api/content", { cache: "no-store" });
      let data = {};
      try { data = await res.json(); } catch (e) {}
      if (!res.ok || !data.ok || !data.content) throw Error(data.error || `HTTP ${res.status}`);
      if (requestId !== editorState.requestId) return;
      const fresh = deepCloneContent(data.content);
      editorState.base = deepCloneContent(fresh);
      editorState.draft = deepCloneContent(fresh);
      editorState.revision = String(data.revision || "");
      editorState.status = "ready";
      applyContentToSite(fresh);
    } catch (error) {
      if (requestId !== editorState.requestId) return;
      editorState.status = "error";
      editorState.addCardOnReady = false;
      editorState.error = `没能读取本地 content.js。${error && error.message ? ` ${error.message}` : ""}`;
    }
    renderEditor();
    if (editorState.status === "ready" && editorState.addCardOnReady) {
      editorState.addCardOnReady = false;
      const addCardButton = $("#editorAddCard");
      if (addCardButton) addCardButton.click();
    }
  }

  function closeContentEditorImmediately() {
    editorState.requestId++;
    editorState.status = "closed";
    editorState.base = null;
    editorState.draft = null;
    editorState.revision = "";
    editorState.saving = false;
    editorState.error = "";
    editorState.conflict = false;
    editorState.addCardOnReady = false;
    $("#contentEditorLayer").classList.add("hidden");
    $("#editorMessage").classList.add("hidden");
  }

  function requestCloseEditor() {
    if (editorState.saving) { toast("正在保存，请稍候。"); return; }
    if (editorState.status === "ready" && editorIsDirty()) {
      toast("有未保存的修改：请先点「保存到站点」，或点「还原更改」放弃修改。");
      return;
    }
    closeContentEditorImmediately();
  }

  async function discardEditorChanges() {
    if (editorState.status !== "ready" || editorState.saving || !editorState.base) return;
    if (editorState.conflict) {
      await openContentEditor();
      toast("已重新载入最新的 content.js。");
      return;
    }
    editorState.draft = deepCloneContent(editorState.base);
    editorState.error = "";
    renderEditor();
    toast("已还原到上次保存的内容。");
  }

  function normalizeEditorTabs(draft) {
    Object.keys(draft.sections || {}).forEach((sectionId) => {
      if (!editorUsesCategory(sectionId)) return;
      const section = draft.sections[sectionId];
      const existing = Array.isArray(section.tabs) ? section.tabs : [];
      const categories = [];
      (section.cards || []).forEach((card) => {
        const category = String(card.category || "").trim();
        if (category && category !== "全部" && !categories.includes(category)) categories.push(category);
      });
      const kept = existing.filter((tab) => tab !== "全部" && categories.includes(tab));
      const added = categories.filter((category) => !kept.includes(category));
      section.tabs = ["全部", ...kept, ...added];
    });
  }

  async function saveEditorContent() {
    if (editorState.status !== "ready" || editorState.saving || !editorIsDirty()) return;
    const requestId = editorState.requestId;
    normalizeEditorTabs(editorState.draft);
    editorState.saving = true;
    editorState.error = "";
    updateEditorChrome();
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revision: editorState.revision, content: editorState.draft }),
      });
      let data = {};
      try { data = await res.json(); } catch (e) {}
      if (!res.ok || !data.ok) {
        editorState.conflict = res.status === 409;
        throw Error(data.error || `HTTP ${res.status}`);
      }
      if (requestId !== editorState.requestId) return;
      const fresh = deepCloneContent(data.content);
      editorState.base = deepCloneContent(fresh);
      editorState.draft = deepCloneContent(fresh);
      editorState.revision = String(data.revision || "");
      editorState.saving = false;
      editorState.status = "ready";
      editorState.error = "";
      editorState.conflict = false;
      applyContentToSite(fresh);
      toast("内容已保存到 content.js，并已在当前页面生效。");
    } catch (error) {
      if (requestId !== editorState.requestId) return;
      editorState.saving = false;
      editorState.error = error && error.message ? error.message : String(error);
      toast("保存失败：" + editorState.error);
    }
    if (requestId === editorState.requestId) renderEditor();
  }

  function handleEditorInput(event) {
    if (editorState.status !== "ready" || editorState.saving || !editorState.draft) return;
    const input = event.target.closest("[data-editor-path]");
    if (!input || !$("#editorBody").contains(input)) return;
    const kind = input.dataset.editorKind || "";
    let value = input.value;
    if (kind === "number") {
      const number = Number(value);
      value = Number.isFinite(number) ? number : 0;
    } else if (kind === "tags") {
      value = parseCommissionTags(value);
    }
    editorPathSet(editorState.draft, input.dataset.editorPath, value);
    if (kind !== "tags" && kind !== "number" && input.closest(".editor-card") && input.dataset.editorPath.endsWith(".title")) {
      const titleEl = input.closest(".editor-card").querySelector(".editor-card-title");
      if (titleEl) titleEl.textContent = value || "未命名卡片";
    }
    editorState.error = "";
    updateEditorChrome();
  }

  function handleEditorBodyClick(event) {
    if (event.target.closest("#editorRetryBtn")) { openContentEditor(); return; }
    if (editorState.status !== "ready" || !editorState.draft) return;
    if (editorState.saving) return;
    const sectionButton = event.target.closest("[data-editor-section]");
    if (sectionButton) {
      editorState.sectionId = sectionButton.dataset.editorSection;
      editorState.expandedCard = 0;
      editorState.error = "";
      renderEditor();
      $("#editorBody").scrollTop = 0;
      return;
    }
    const section = editorState.draft.sections[editorState.sectionId];
    if (!section || !Array.isArray(section.cards)) return;
    if (event.target.closest("#editorAddCard")) {
      if (section.cards.length >= 100) { toast("每个页面最多编辑 100 张卡片。"); return; }
      const card = {};
      if (editorUsesCategory(editorState.sectionId)) {
        card.category = (section.tabs || []).find((tab) => tab !== "全部") || "全部";
      }
      Object.assign(card, {
        title: "新卡片", desc: "在这里写卡片简介。", meta: "新内容", tags: [], status: "NEW",
        accent: EDITOR_ACCENTS[section.cards.length % EDITOR_ACCENTS.length][0], href: "",
      });
      section.cards.push(card);
      editorState.expandedCard = section.cards.length - 1;
      renderEditor();
      const newNode = $(`.editor-card[data-editor-card-index="${editorState.expandedCard}"]`);
      if (newNode && newNode.scrollIntoView) newNode.scrollIntoView({ block: "nearest" });
      return;
    }
    const toggle = event.target.closest("[data-editor-card-toggle]");
    if (toggle) {
      const index = Number(toggle.dataset.editorCardToggle);
      editorState.expandedCard = editorState.expandedCard === index ? null : index;
      renderEditor();
      return;
    }
    const move = event.target.closest("[data-editor-card-move]");
    if (move) {
      const index = Number(move.dataset.editorCardIndex);
      const target = index + Number(move.dataset.editorCardMove);
      if (index < 0 || index >= section.cards.length || target < 0 || target >= section.cards.length) return;
      const moved = section.cards.splice(index, 1)[0];
      section.cards.splice(target, 0, moved);
      editorState.expandedCard = target;
      renderEditor();
      return;
    }
    const remove = event.target.closest("[data-editor-card-remove]");
    if (remove) {
      const index = Number(remove.dataset.editorCardRemove);
      if (!Number.isInteger(index) || index < 0 || index >= section.cards.length) return;
      section.cards.splice(index, 1);
      if (editorState.expandedCard === index) editorState.expandedCard = section.cards.length ? Math.min(index, section.cards.length - 1) : null;
      else if (editorState.expandedCard != null && editorState.expandedCard > index) editorState.expandedCard--;
      renderEditor();
      toast("已从草稿移除卡片；保存前可点「还原更改」恢复。");
    }
  }

  function updateWallpaperEngineStatus() {
    const el = $("#wallpaperEngineStatus");
    if (!wallpaperEngineInfo) { el.textContent = "Wallpaper Engine：检测中…"; return; }
    if (!wallpaperEngineInfo.available) {
      el.textContent = "Wallpaper Engine：未检测到";
      return;
    }
    el.textContent = wallpaperEngineInfo.captured ? "Wallpaper Engine：已抓取短循环" : "Wallpaper Engine：已检测到";
  }

  async function refreshWallpaperEngineInfo() {
    try {
      const res = await fetch("/api/wallpaper-engine/info", { cache: "no-store" });
      if (!res.ok) throw Error(`HTTP ${res.status}`);
      wallpaperEngineInfo = await res.json();
    } catch (e) {
      wallpaperEngineInfo = { available: false, error: true };
    }
    updateWallpaperEngineStatus();
    updateRecropButton();
  }

  async function captureWallpaperEngine() {
    const button = $("#wallpaperEngineBtn");
    if (button.disabled) return;
    const original = button.textContent;
    button.disabled = true;
    button.textContent = "正在抓取小红车壁纸…（约 15 秒）";
    try {
      const res = await fetch("/api/wallpaper-engine/capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      let data = {};
      try { data = await res.json(); } catch (e) {}
      if (!res.ok || !data.success) throw Error(data.error || `HTTP ${res.status}`);
      wallpaperEngineVersion = Date.now();
      wallpaperEngineInfo = {
        available: true,
        title: data.title,
        type: data.type,
        captured: {
          url: data.url || "/cache/wallpaper-engine-loop.webp",
          title: data.title,
          type: data.type,
          capturedAt: data.capturedAt || "",
          width: data.width || 0,
          height: data.height || 0,
          isStale: false,
        },
      };
      updateWallpaperEngineStatus();
      $("#wallpaperSelect").value = "wallpaper-engine";
      openCropLayer("wallpaper-engine", true);
    } catch (e) {
      toast("抓取小红车壁纸失败：" + (e.message || e));
    } finally {
      button.disabled = false;
      button.textContent = original;
    }
  }

  async function saveWallpaperFile(file) {
    if (!file) return;
    const isVideo = file.type.startsWith("video/") || /\.(mp4|webm|mov)$/i.test(file.name);
    const isImage = file.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(file.name);
    if (!isVideo && !isImage) { toast("请选择图片、GIF、MP4 或 WebM 文件。"); return; }
    if (file.size > 80 * 1024 * 1024) { toast("文件太大了，请控制在 80MB 以内。"); return; }
    const kind = isVideo ? "video" : "image";
    try {
      const customExtension = isVideo ? (/webm/i.test(file.type + file.name) ? "webm" : (/quicktime|\.mov$/i.test(file.type + file.name) ? "mov" : "mp4")) : (/png/i.test(file.type) ? "png" : (/webp/i.test(file.type) ? "webp" : (/gif/i.test(file.type) ? "gif" : "jpg")));
      const record = { blob: file, name: `${isVideo ? "我的上传视频" : "我的上传壁纸"}.${customExtension}`, kind, type: file.type };
      await mediaPut("custom-wallpaper", record);
      if (customWallpaperUrl) URL.revokeObjectURL(customWallpaperUrl);
      customWallpaper = record;
      customWallpaperUrl = URL.createObjectURL(file);
      settings.wallpaperCrops.custom = { zoom: CROP_DEFAULT_ZOOM, x: 50, y: 50, rotation: 0 };
      persistSettings();
      renderWallpaperOptions();
      $("#wallpaperSelect").value = "custom";
      openCropLayer("custom", true);
    } catch (e) {
      toast("保存壁纸失败：" + (e.message || e));
    }
  }

  function updateCommissionArtControls() {
    const hasArt = !!commissionArtUrl;
    $("#commissionArtCropBtn").classList.toggle("hidden", !hasArt);
    $("#commissionArtUploadBtn").textContent = hasArt ? "更换约稿图" : "上传 / 更换约稿图";
    $("#commissionArtStatus").textContent = hasArt
      ? `当前：${commissionArt && commissionArt.name ? commissionArt.name : "已上传的约稿图"}（只保存在本浏览器）`
      : "当前使用示例占位图。";
  }

  async function saveCommissionArtFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { toast("约稿按钮背景图请选择图片文件。"); return; }
    if (file.size > 80 * 1024 * 1024) { toast("文件太大了，请控制在 80MB 以内。"); return; }
    try {
      const record = { blob: file, name: file.name, kind: "image", type: file.type };
      await mediaPut("commission-art", record);
      if (commissionArtUrl) URL.revokeObjectURL(commissionArtUrl);
      commissionArt = record;
      commissionArtUrl = URL.createObjectURL(file);
      settings.wallpaperCrops["commission-art"] = { zoom: CROP_DEFAULT_ZOOM, x: 50, y: 50, rotation: 0 };
      persistSettings();
      updateCommissionArtControls();
      drawCommissionArt();
      await openCropLayer("commission-art", true);
    } catch (e) {
      toast("保存约稿按钮背景图失败：" + (e.message || e));
    }
  }

  function parseCommissionTags(value) {
    return [...new Set(String(value || "").split(/[,，]/).map((tag) => tag.trim().replace(/^#+/, "")).filter(Boolean))].slice(0, 14);
  }

  function commissionKnownTags() {
    const tags = [];
    const add = (list) => (list || []).forEach((value) => {
      const tag = String(value || "").trim();
      if (tag && !tags.includes(tag)) tags.push(tag);
    });
    commissionItems.forEach((item) => add(item.tags));
    commissionDraft.forEach((draft) => add(draft.tags));
    add(commissionCustomTags);
    return tags;
  }

  function persistCommissionCustomTags() {
    try { localStorage.setItem(COMMISSION_TAGS_KEY, JSON.stringify(commissionCustomTags)); } catch (e) {}
  }

  function commissionFilterTags() {
    const tags = [];
    commissionItems.forEach((item) => (item.tags || []).forEach((tag) => { if (tag && !tags.includes(tag)) tags.push(tag); }));
    commissionCustomTags.forEach((tag) => { if (!tags.includes(tag)) tags.push(tag); });
    return tags;
  }

  function addCommissionCustomTag(rawValue) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能添加标签。"); return; }
    const tag = String(rawValue || "").trim().replace(/^#+/, "").replace(/\s+/g, " ").slice(0, 24);
    if (!tag) { toast("请输入标签名称。"); return; }
    if (commissionKnownTags().includes(tag)) { toast(`标签「${tag}」已经存在。`); return; }
    commissionCustomTags.push(tag);
    persistCommissionCustomTags();
    commissionTagCreatorOpen = false;
    renderCommissionTagFilter();
    toast(`已添加自定义标签「${tag}」。`);
  }

  function toggleCommissionTagInInput(input, tag) {
    if (!input || !tag) return;
    const tags = parseCommissionTags(input.value);
    const index = tags.indexOf(tag);
    if (index >= 0) tags.splice(index, 1); else tags.push(tag);
    input.value = tags.join(", ");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function renderCommissionTagChoices() {
    const detailBox = $("#commissionDetailTagChoices");
    if (detailBox) {
      const active = parseCommissionTags(($("#commissionDetailTags") || {}).value || "");
      const tags = commissionKnownTags();
      detailBox.innerHTML = tags.length
        ? tags.map((tag) => `<button class="commission-tag-choice${active.includes(tag) ? " is-active" : ""}" type="button" data-commission-detail-tag="${esc(tag)}" aria-pressed="${active.includes(tag)}">${esc(tag)}</button>`).join("")
        : `<span class="commission-tag-empty">还没有已有标签，输入后保存即可在其它稿件里直接点选</span>`;
    }
    const uploadBox = $("#commissionUploadTagChoices");
    if (uploadBox) {
      const tags = commissionKnownTags();
      uploadBox.innerHTML = tags.length
        ? tags.map((tag) => `<button class="commission-tag-choice" type="button" data-commission-upload-tag="${esc(tag)}">${esc(tag)}</button>`).join("")
        : `<span class="commission-tag-empty">还没有已有标签；保存第一枚标签后，下次可以直接点选</span>`;
    }
  }

  function renderCommissionTagFilter() {
    const panel = $("#commissionTagFilterPanel");
    const button = $("#sectionFilterBtn");
    if (!panel || !button) return;
    const active = state.section === "commissions" && commissionItems.length > 0;
    const tags = commissionFilterTags();
    if (commissionTagFilter && !tags.includes(commissionTagFilter)) commissionTagFilter = "";
    button.classList.toggle("is-active", active && (commissionFilterOpen || !!commissionTagFilter));
    button.setAttribute("aria-expanded", String(active && commissionFilterOpen));
    button.title = active ? "按标签筛选" : "筛选";
    panel.classList.toggle("hidden", !(active && commissionFilterOpen));
    if (!active) return;
    const addControl = READ_ONLY_SHARE ? "" : (commissionTagCreatorOpen
      ? `<form class="commission-tag-add-form" id="commissionTagAddForm"><input id="commissionTagCreatorInput" type="text" maxlength="24" placeholder="输入标签，回车添加" autocomplete="off" aria-label="自定义标签名称"><button type="submit">添加</button><button type="button" data-commission-tag-cancel>取消</button></form>`
      : `<button class="commission-tag-add-btn" type="button" data-commission-tag-add>+tag</button>`);
    panel.innerHTML = `<span class="commission-filter-label">标签筛选</span><button class="commission-filter-chip${!commissionTagFilter ? " is-active" : ""}" type="button" data-commission-tag-filter="" aria-pressed="${!commissionTagFilter}">全部</button>${tags.map((tag) => `<button class="commission-filter-chip${commissionTagFilter === tag ? " is-active" : ""}" type="button" data-commission-tag-filter="${esc(tag)}" aria-pressed="${commissionTagFilter === tag}">${esc(tag)}</button>`).join("")}${addControl}`;
    if (commissionTagCreatorOpen) {
      const input = $("#commissionTagCreatorInput");
      if (input) setTimeout(() => input.focus(), 0);
    }
  }

  function updateCommissionBatchState() {
    const active = state.section === "commissions";
    const hasItems = active && commissionItems.length > 0;
    const available = hasItems && !READ_ONLY_SHARE;
    const existing = new Set(commissionItems.map((item) => item.id));
    [...commissionSelected].forEach((id) => { if (!existing.has(id)) commissionSelected.delete(id); });
    if (!available) { commissionBatchMode = false; commissionSelected.clear(); commissionBatchDeleteArmed = false; }
    const toggle = $("#commissionBatchToggleBtn");
    if (toggle) {
      toggle.classList.toggle("hidden", !available);
      toggle.textContent = commissionBatchMode ? "退出批量" : "批量管理";
      toggle.setAttribute("aria-pressed", String(available && commissionBatchMode));
    }
    const bar = $("#commissionBatchBar");
    if (bar) {
      const show = available && commissionBatchMode;
      bar.classList.toggle("hidden", !show);
      if (show) {
        $("#commissionBatchCount").textContent = `已选 ${commissionSelected.size} 张`;
        $("#commissionBatchDeleteBtn").textContent = commissionBatchDeleteArmed ? `再点一次确认删除（${commissionSelected.size} 张）` : `删除所选`;
        $("#commissionBatchDeleteBtn").disabled = commissionSelected.size === 0;
        $("#commissionBatchAddTagBtn").disabled = commissionSelected.size === 0;
        const visible = currentCommissionVisibleItems();
        $("#commissionBatchSelectAllBtn").textContent = visible.length && visible.every((item) => commissionSelected.has(item.id)) ? "取消全选" : "全选";
        const choices = $("#commissionBatchTagChoices");
        const tags = commissionKnownTags();
        if (choices) choices.innerHTML = tags.length
          ? tags.map((tag) => `<button class="commission-tag-choice" type="button" data-commission-batch-tag="${esc(tag)}">${esc(tag)}</button>`).join("")
          : `<span class="commission-tag-empty">保存第一枚自定义标签后，这里会变成可直接点击的标签按钮</span>`;
      }
    }
    renderCommissionTagFilter();
  }

  function newCommissionId() {
    return (window.crypto && typeof window.crypto.randomUUID === "function")
      ? window.crypto.randomUUID()
      : `commission-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function commissionTitleFromFile(name) {
    return String(name || "未命名稿件").replace(/\.[^.]+$/, "").trim().slice(0, 80) || "未命名稿件";
  }

  function commissionFileIsImage(file) {
    return !!file && (String(file.type || "").toLowerCase().startsWith("image/") || /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(file.name || ""));
  }

  function syncCommissionDraftFields() {
    $$(".commission-draft").forEach((row) => {
      const index = Number(row.dataset.draftIndex);
      const draft = commissionDraft[index];
      if (!draft) return;
      const tagsInput = row.querySelector(".commission-draft-tags");
      if (tagsInput) draft.tags = parseCommissionTags(tagsInput.value);
    });
  }

  function renderCommissionDrafts() {
    const list = $("#commissionDraftList");
    const count = commissionDraft.length;
    $("#commissionUploadCount").textContent = count ? `已选择 ${count} 张图片` : "还没选择图片";
    const saveBtn = $("#commissionUploadSaveBtn");
    saveBtn.disabled = count === 0;
    saveBtn.textContent = count ? `保存 ${count} 张稿件` : "保存稿件";
    if (!count) {
      list.innerHTML = '<div class="commission-draft-empty">还没有选择图片。点上面的「选择图片」可以一次选多张。</div>';
      renderCommissionTagChoices();
      return;
    }
    const suggestedTags = commissionKnownTags();
    list.innerHTML = commissionDraft.map((draft, index) => `
      <div class="commission-draft" data-draft-index="${index}">
        <img src="${esc(draft.url)}" alt="">
        <div class="commission-draft-fields">
          <input class="commission-draft-tags" type="text" value="${esc((draft.tags || []).join(", "))}" placeholder="自定义标签，逗号分隔（如：原创, 全身）" aria-label="第 ${index + 1} 张的标签">
          ${suggestedTags.length ? `<div class="commission-tag-choices compact">${suggestedTags.map((tag) => `<button class="commission-tag-choice${(draft.tags || []).includes(tag) ? " is-active" : ""}" type="button" data-commission-draft-tag="${esc(tag)}" data-draft-index="${index}" aria-pressed="${(draft.tags || []).includes(tag)}">${esc(tag)}</button>`).join("")}</div>` : ""}
          <span class="commission-draft-file">${esc(draft.file.name)} · ${(draft.file.size / 1048576).toFixed(1)} MB</span>
        </div>
        <button class="commission-draft-remove" type="button" data-draft-remove="${index}" aria-label="移除第 ${index + 1} 张">×</button>
      </div>`).join("");
    renderCommissionTagChoices();
  }

  function openCommissionUpload() {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能上传稿件。"); return; }
    commissionDraft = [];
    $("#commissionBulkTags").value = "";
    $("#commissionFilesInput").value = "";
    renderCommissionDrafts();
    $("#commissionUploadLayer").classList.remove("hidden");
  }

  function closeCommissionUpload() {
    commissionDraft.forEach((draft) => { if (draft.url) URL.revokeObjectURL(draft.url); });
    commissionDraft = [];
    $("#commissionDraftList").innerHTML = "";
    $("#commissionBulkTags").value = "";
    $("#commissionFilesInput").value = "";
    $("#commissionUploadLayer").classList.add("hidden");
  }

  function addCommissionDrafts(files) {
    let skipped = 0;
    Array.from(files || []).forEach((file) => {
      if (!commissionFileIsImage(file) || file.size > 80 * 1024 * 1024) { skipped += 1; return; }
      commissionDraft.push({
        id: newCommissionId(),
        file,
        url: URL.createObjectURL(file),
        title: "",
        tags: [],
      });
    });
    renderCommissionDrafts();
    if (skipped) toast(`已忽略 ${skipped} 个不支持或超过 80MB 的文件。`);
  }

  function applyCommissionBulkTags() {
    if (!commissionDraft.length) { toast("先选择要上传的稿件图片。"); return; }
    const tags = parseCommissionTags($("#commissionBulkTags").value);
    if (!tags.length) { toast("先在左边填一个要统一添加的标签。"); return; }
    syncCommissionDraftFields();
    commissionDraft.forEach((draft) => {
      draft.tags = parseCommissionTags([...(draft.tags || []), ...tags].join(","));
    });
    renderCommissionDrafts();
    $("#commissionBulkTags").value = "";
    toast(`已把标签加到这批 ${commissionDraft.length} 张稿件。`);
  }

  async function saveCommissionDrafts() {
    if (!commissionDraft.length) return;
    syncCommissionDraftFields();
    const button = $("#commissionUploadSaveBtn");
    if (button.disabled) return;
    const drafts = commissionDraft.slice();
    button.disabled = true;
    button.textContent = "正在保存…";
    try {
      const saved = [];
      for (const draft of drafts) {
        await mediaPut(`commission:${draft.id}`, { blob: draft.file, name: draft.file.name, type: draft.file.type });
        saved.push({
          id: draft.id,
          title: "",
          titleCustom: false,
          tags: parseCommissionTags((draft.tags || []).join(",")),
          fileName: draft.file.name,
          createdAt: Date.now(),
          url: draft.url,
        });
      }
      commissionItems = [...saved, ...commissionItems];
      persistCommissionMeta();
      commissionDraft = [];
      $("#commissionDraftList").innerHTML = "";
      $("#commissionBulkTags").value = "";
      $("#commissionUploadLayer").classList.add("hidden");
      state.tab = "全部";
      if (state.section === "commissions") {
        renderTabs(C.sections.commissions);
        renderCards();
      }
      updateCommissionControls();
      toast(`已上传 ${saved.length} 张稿件。`);
    } catch (e) {
      toast("保存稿件失败：" + (e.message || e));
      button.disabled = false;
      button.textContent = `保存 ${commissionDraft.length} 张稿件`;
    }
  }

  function activeCommissionItem() {
    return commissionItems.find((item) => item.id === commissionDetailId) || null;
  }

  function openCommissionDetail(id) {
    const item = commissionItems.find((entry) => entry.id === id);
    if (!item) return;
    commissionDetailId = item.id;
    const image = $("#commissionDetailImage");
    image.src = item.url;
    image.alt = "约稿图片";
    $("#commissionDetailTags").value = (item.tags || []).join(", ");
    $("#commissionDetailTags").readOnly = READ_ONLY_SHARE;
    commissionDeletePending = false;
    const deleteBtn = $("#commissionDetailDeleteBtn");
    deleteBtn.classList.toggle("hidden", READ_ONLY_SHARE);
    deleteBtn.textContent = "删除这张稿件";
    deleteBtn.classList.remove("is-confirming");
    $("#commissionDetailPinBtn").classList.toggle("hidden", READ_ONLY_SHARE);
    updateCommissionDetailPinButton(item);
    renderCommissionTagChoices();
    $("#commissionDetailLayer").classList.remove("hidden");
  }

  function closeCommissionDetail() {
    commissionDetailId = null;
    commissionDeletePending = false;
    const deleteBtn = $("#commissionDetailDeleteBtn");
    if (deleteBtn) { deleteBtn.textContent = "删除这张稿件"; deleteBtn.classList.remove("is-confirming"); }
    $("#commissionDetailImage").removeAttribute("src");
    $("#commissionDetailImage").alt = "";
    $("#commissionReplaceInput").value = "";
    $("#commissionDetailLayer").classList.add("hidden");
  }

  function refreshCommissionView() {
    if (state.section === "commissions" && state.ready) {
      renderTabs(C.sections.commissions);
      renderCards();
    }
    updateCommissionControls();
  }

  function saveCommissionDetail() {
    const item = activeCommissionItem();
    if (!item) return;
    item.tags = parseCommissionTags($("#commissionDetailTags").value);
    persistCommissionMeta();
    closeCommissionDetail();
    refreshCommissionView();
    toast("稿件信息已保存。");
  }

  async function deleteCommissionItems(ids) {
    const targets = [...new Set(ids || [])].filter((id) => commissionItems.some((item) => item.id === id));
    if (!targets.length || READ_ONLY_SHARE) return 0;
    await Promise.all(targets.map((id) => mediaDelete(`commission:${id}`).catch(() => {})));
    const targetSet = new Set(targets);
    commissionItems.forEach((item) => {
      if (!targetSet.has(item.id)) return;
      commissionSelected.delete(item.id);
      if (item.url && item.url.startsWith("blob:")) { try { URL.revokeObjectURL(item.url); } catch (e) {} }
    });
    commissionItems = commissionItems.filter((item) => !targetSet.has(item.id));
    if (commissionDetailId && targetSet.has(commissionDetailId)) closeCommissionDetail();
    if (commissionTagFilter && !commissionItems.some((item) => (item.tags || []).includes(commissionTagFilter))) commissionTagFilter = "";
    commissionBatchDeleteArmed = false;
    persistCommissionMeta();
    refreshCommissionView();
    return targets.length;
  }

  async function requestDeleteCommissionDetail() {
    const item = activeCommissionItem();
    if (!item || READ_ONLY_SHARE) return;
    const button = $("#commissionDetailDeleteBtn");
    if (!commissionDeletePending) {
      commissionDeletePending = true;
      button.textContent = "再点一次确认删除";
      button.classList.add("is-confirming");
      toast("再点一次「确认删除」，这张稿件会从本地和游客发布包中移除。");
      return;
    }
    commissionDeletePending = false;
    const count = await deleteCommissionItems([item.id]);
    if (count) toast("已删除这张稿件。");
  }

  function nextPinnedTime(items) {
    return Math.max(Date.now(), ...items.map((item) => Number(item.pinnedAt) || 0)) + 1;
  }

  function updateCommissionDetailPinButton(item) {
    const button = $("#commissionDetailPinBtn");
    if (!button || !item) return;
    const pinned = item.pinned === true;
    button.classList.toggle("is-pinned", pinned);
    button.textContent = pinned ? "★" : "☆";
    button.setAttribute("aria-pressed", String(pinned));
    button.setAttribute("aria-label", pinned ? "取消置顶这张稿件" : "置顶这张稿件");
    button.title = pinned ? "取消置顶" : "置顶这张稿件";
  }

  function toggleCommissionPin(id) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能修改置顶。"); return; }
    const item = commissionItems.find((entry) => entry.id === id);
    if (!item) return;
    if (item.pinned) { item.pinned = false; item.pinnedAt = 0; }
    else { item.pinned = true; item.pinnedAt = nextPinnedTime(commissionItems); }
    persistCommissionMeta();
    if (commissionDetailId === id) updateCommissionDetailPinButton(item);
    refreshCommissionView();
    toast(item.pinned ? "已置顶，将固定显示在约稿列表最前面，不受随机排序影响。" : "已取消置顶，将随未置顶图片参与随机排序。");
  }

  function toggleCommissionSelection(id) {
    if (!commissionItems.some((item) => item.id === id)) return;
    if (commissionSelected.has(id)) commissionSelected.delete(id); else commissionSelected.add(id);
    commissionBatchDeleteArmed = false;
    renderCards();
    updateCommissionControls();
  }

  function setCommissionBatchMode(open) {
    if (READ_ONLY_SHARE) return;
    commissionBatchMode = !!open;
    commissionSelected.clear();
    commissionBatchDeleteArmed = false;
    renderCards();
    updateCommissionControls();
  }

  function toggleAllVisibleCommissions() {
    const visible = currentCommissionVisibleItems();
    const allSelected = visible.length && visible.every((item) => commissionSelected.has(item.id));
    visible.forEach((item) => { if (allSelected) commissionSelected.delete(item.id); else commissionSelected.add(item.id); });
    commissionBatchDeleteArmed = false;
    renderCards();
    updateCommissionControls();
  }

  function applyCommissionBatchTags(explicitValue) {
    if (!commissionSelected.size) { toast("先勾选要加标签的稿件。"); return; }
    const input = $("#commissionBatchTagInput");
    const tags = parseCommissionTags(explicitValue !== undefined ? explicitValue : (input ? input.value : ""));
    if (!tags.length) { toast("请输入一个标签，或点下方的已有标签。"); return; }
    commissionItems.forEach((item) => {
      if (!commissionSelected.has(item.id)) return;
      item.tags = parseCommissionTags([...(item.tags || []), ...tags].join(","));
      item.titleCustom = false;
    });
    if (input) input.value = "";
    commissionBatchDeleteArmed = false;
    persistCommissionMeta();
    refreshCommissionView();
    toast(`已给 ${commissionSelected.size} 张稿件添加标签：${tags.join("、")}`);
  }

  async function requestDeleteSelectedCommissions() {
    if (!commissionSelected.size) { toast("先勾选要删除的稿件。"); return; }
    if (!commissionBatchDeleteArmed) {
      commissionBatchDeleteArmed = true;
      updateCommissionControls();
      toast(`再点一次「确认删除」，将删除选中的 ${commissionSelected.size} 张稿件。`);
      return;
    }
    commissionBatchDeleteArmed = false;
    const count = await deleteCommissionItems([...commissionSelected]);
    if (count) toast(`已删除 ${count} 张稿件。`);
  }

  async function replaceCommissionDetailImage(file) {
    const item = activeCommissionItem();
    if (!item || !file) return;
    if (!commissionFileIsImage(file)) { toast("替换图源请选择图片文件。"); return; }
    if (file.size > 80 * 1024 * 1024) { toast("文件太大了，请控制在 80MB 以内。"); return; }
    try {
      await mediaPut(`commission:${item.id}`, { blob: file, name: file.name, type: file.type });
      const oldUrl = item.url;
      item.url = URL.createObjectURL(file);
      item.fileName = file.name;
      persistCommissionMeta();
      const image = $("#commissionDetailImage");
      image.src = item.url;
      image.alt = "约稿图片";
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      refreshCommissionView();
      toast("已替换这张稿件的图源。");
    } catch (e) {
      toast("替换图源失败：" + (e.message || e));
    }
  }

  async function commissionItemFile(item) {
    const response = await fetch(item.url);
    if (!response.ok) throw Error("无法读取这张稿件图片。");
    const blob = await response.blob();
    const fileName = item.fileName || `commission-${item.id.slice(0, 8)}.png`;
    return new File([blob], fileName, { type: blob.type || "image/png" });
  }

  function closeCommissionPicker() {
    commissionPickApply = null;
    commissionPickPage = 1;
    $("#commissionPickGrid").innerHTML = "";
    $("#commissionPickLayer").classList.add("hidden");
  }

  function renderCommissionPicker() {
    const pageSize = 20;
    const total = commissionItems.length;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    commissionPickPage = Math.max(1, Math.min(pages, commissionPickPage));
    const start = (commissionPickPage - 1) * pageSize;
    const visible = commissionItems.slice(start, start + pageSize);
    $("#commissionPickGrid").innerHTML = visible.map((item) => {
      const tags = (item.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join("");
      return `<button class="commission-pick-card" type="button" data-commission-pick-id="${esc(item.id)}" aria-label="选取稿件${item.tags && item.tags.length ? "：" + esc(item.tags.join("、")) : ""}">
        <img src="${esc(item.url)}" alt="约稿图片" loading="lazy">
        ${tags ? `<span class="commission-pick-tags">${tags}</span>` : ""}
      </button>`;
    }).join("");
    $("#commissionPickPageInfo").textContent = `第 ${commissionPickPage} / ${pages} 页 · 共 ${total} 张`;
    $("#commissionPickPrevBtn").disabled = commissionPickPage <= 1;
    $("#commissionPickNextBtn").disabled = commissionPickPage >= pages;
    $("#commissionPickGrid").scrollTop = 0;
  }

  function changeCommissionPickPage(direction) {
    const pages = Math.max(1, Math.ceil(commissionItems.length / 20));
    const next = Math.max(1, Math.min(pages, commissionPickPage + direction));
    if (next === commissionPickPage) return;
    commissionPickPage = next;
    renderCommissionPicker();
  }

  function openCommissionPicker(apply) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能修改图片。"); return; }
    if (!commissionItems.length) { toast("还没有可用的稿件，请先到约稿展示上传稿件。"); return; }
    if (typeof apply !== "function") return;
    commissionPickApply = apply;
    commissionPickPage = 1;
    renderCommissionPicker();
    $("#commissionPickLayer").classList.remove("hidden");
  }

  async function chooseCommissionForImage(id) {
    const apply = commissionPickApply;
    const item = commissionItems.find((entry) => entry.id === id);
    if (!apply || !item) return;
    try {
      const file = await commissionItemFile(item);
      closeCommissionPicker();
      await apply(file, item);
    } catch (e) { toast("选取稿件失败：" + (e.message || e)); }
  }

  function parseGalleryTags(value) { return parseCommissionTags(value); }
  function newGalleryId() { return newOcId("gal"); }

  function galleryKnownTags() {
    const tags = [];
    const add = (list) => (list || []).forEach((value) => {
      const tag = String(value || "").trim();
      if (tag && !tags.includes(tag)) tags.push(tag);
    });
    galleryItems.forEach((item) => add(item.tags));
    galleryDraft.forEach((draft) => add(draft.tags));
    add(galleryCustomTags);
    return tags;
  }

  function persistGalleryCustomTags() {
    try { localStorage.setItem(GALLERY_TAGS_KEY, JSON.stringify(galleryCustomTags)); } catch (e) {}
  }

  function galleryFilterTags() {
    const tags = [];
    galleryItems.forEach((item) => (item.tags || []).forEach((tag) => { if (tag && !tags.includes(tag)) tags.push(tag); }));
    galleryCustomTags.forEach((tag) => { if (!tags.includes(tag)) tags.push(tag); });
    return tags;
  }

  function addGalleryCustomTag(rawValue) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能添加标签。"); return; }
    const tag = String(rawValue || "").trim().replace(/^#+/, "").replace(/\s+/g, " ").slice(0, 24);
    if (!tag) { toast("请输入标签名称。"); return; }
    if (galleryKnownTags().includes(tag)) { toast(`标签「${tag}」已经存在。`); return; }
    galleryCustomTags.push(tag);
    persistGalleryCustomTags();
    galleryTagCreatorOpen = false;
    renderGalleryTagFilter();
    toast(`已添加相册标签「${tag}」。`);
  }

  function toggleGalleryTagInInput(input, tag) {
    if (!input || !tag) return;
    const tags = parseGalleryTags(input.value);
    const index = tags.indexOf(tag);
    if (index >= 0) tags.splice(index, 1); else tags.push(tag);
    input.value = tags.join(", ");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function renderGalleryTagChoices() {
    const detailBox = $("#galleryDetailTagChoices");
    if (detailBox) {
      const active = parseGalleryTags(($("#galleryDetailTags") || {}).value || "");
      const tags = galleryKnownTags();
      detailBox.innerHTML = tags.length
        ? tags.map((tag) => `<button class="commission-tag-choice${active.includes(tag) ? " is-active" : ""}" type="button" data-gallery-detail-tag="${esc(tag)}" aria-pressed="${active.includes(tag)}">${esc(tag)}</button>`).join("")
        : `<span class="commission-tag-empty">还没有相册标签，输入后保存即可复用</span>`;
    }
    const uploadBox = $("#galleryUploadTagChoices");
    if (uploadBox) {
      const tags = galleryKnownTags();
      uploadBox.innerHTML = tags.length
        ? tags.map((tag) => `<button class="commission-tag-choice" type="button" data-gallery-upload-tag="${esc(tag)}">${esc(tag)}</button>`).join("")
        : `<span class="commission-tag-empty">还没有相册标签；保存第一枚标签后就能直接点选</span>`;
    }
  }

  function renderGalleryTagFilter() {
    const panel = $("#galleryTagFilterPanel");
    if (!panel) return;
    const active = state.section === "gallery";
    panel.classList.toggle("hidden", !(active && galleryFilterOpen));
    if (!active) return;
    const tags = galleryFilterTags();
    if (galleryTagFilter && !tags.includes(galleryTagFilter)) galleryTagFilter = "";
    const button = $("#sectionFilterBtn");
    if (button) {
      button.classList.toggle("is-active", galleryFilterOpen || !!galleryTagFilter);
      button.setAttribute("aria-expanded", String(galleryFilterOpen));
      button.title = "按标签筛选相册";
    }
    const addControl = READ_ONLY_SHARE ? "" : (galleryTagCreatorOpen
      ? `<form class="commission-tag-add-form" id="galleryTagAddForm"><input id="galleryTagCreatorInput" type="text" maxlength="24" placeholder="输入标签，回车添加" autocomplete="off" aria-label="自定义相册标签名称"><button type="submit">添加</button><button type="button" data-gallery-tag-cancel>取消</button></form>`
      : `<button class="commission-tag-add-btn" type="button" data-gallery-tag-add>+tag</button>`);
    panel.innerHTML = `<span class="commission-filter-label">标签筛选</span><button class="commission-filter-chip${!galleryTagFilter ? " is-active" : ""}" type="button" data-gallery-tag-filter="" aria-pressed="${!galleryTagFilter}">全部</button>${tags.map((tag) => `<button class="commission-filter-chip${galleryTagFilter === tag ? " is-active" : ""}" type="button" data-gallery-tag-filter="${esc(tag)}" aria-pressed="${galleryTagFilter === tag}">${esc(tag)}</button>`).join("")}${addControl}`;
    if (galleryTagCreatorOpen) {
      const input = $("#galleryTagCreatorInput");
      if (input) setTimeout(() => input.focus(), 0);
    }
  }

  function filteredGalleryItems() {
    let items = galleryItems.slice();
    if (state.tab && state.tab !== "全部") items = items.filter((item) => item.category === state.tab);
    if (galleryTagFilter) items = items.filter((item) => (item.tags || []).includes(galleryTagFilter));
    return orderedByVisitShuffle(items, galleryShuffleOrder);
  }

  function galleryPageItems(allItems) {
    if (galleryView !== "pages") return allItems;
    const pages = Math.max(1, Math.ceil(allItems.length / galleryPageSize));
    galleryPage = Math.max(1, Math.min(pages, galleryPage));
    const start = (galleryPage - 1) * galleryPageSize;
    return allItems.slice(start, start + galleryPageSize);
  }

  function currentGalleryVisibleItems() { return galleryPageItems(filteredGalleryItems()); }

  function galleryCardMarkup(item) {
    const tags = (item.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join("");
    const selected = gallerySelected.has(item.id);
    const pinned = item.pinned === true;
    const checkbox = galleryBatchMode && !READ_ONLY_SHARE
      ? `<label class="commission-select-box" title="选择这张图片"><input type="checkbox" data-gallery-select="${esc(item.id)}"${selected ? " checked" : ""} aria-label="选择这张图片"><span aria-hidden="true"></span></label>`
      : "";
    const pinControl = READ_ONLY_SHARE
      ? (pinned ? `<span class="commission-pin-static" title="已置顶" aria-label="已置顶相册图片">★</span>` : "")
      : `<button class="commission-pin-btn${pinned ? " is-pinned" : ""}" type="button" data-gallery-pin="${esc(item.id)}" aria-label="${pinned ? "取消置顶这张图片" : "置顶这张图片"}" title="${pinned ? "取消置顶" : "置顶这张图片"}" aria-pressed="${pinned}">${pinned ? "★" : "☆"}</button>`;
    return `<div class="commission-item${selected ? " is-selected" : ""}${pinned ? " is-pinned" : ""}" data-gallery-item="${esc(item.id)}">
      <button class="commission-card" type="button" data-gallery-open="${esc(item.id)}" aria-label="${esc((item.tags || []).join("、") || "相册图片")}">
        <span class="commission-photo"><img src="${esc(item.url)}" alt="相册图片" loading="lazy"></span>
        <span class="commission-body"><span class="gallery-card-category">${esc(item.category || galleryDefaultCategory())}</span>${tags ? `<span class="tag-list">${tags}</span>` : ""}</span>
      </button>
      ${checkbox}${pinControl}
    </div>`;
  }

  function renderGalleryCards() {
    if (state.section !== "gallery") return;
    const allItems = filteredGalleryItems();
    const items = galleryPageItems(allItems);
    $("#sectionCount").textContent = `${allItems.length} 张`;
    const container = $("#sectionCards");
    container.className = `section-cards commission-masonry gallery-masonry commission-view-${galleryView}`;
    container.innerHTML = items.length
      ? items.map(galleryCardMarkup).join("")
      : `<div class="empty-state"><div class="loading-orbit" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><span>${galleryItems.length ? "这个分类下还没有图片" : "还没有相册图片，点「＋ 上传图片」开始收藏。"}</span></div>`;
    state.ready = true;
    updateGalleryControls();
  }

  function updateGalleryBatchState() {
    const active = state.section === "gallery";
    const available = active && galleryItems.length > 0 && !READ_ONLY_SHARE;
    const existing = new Set(galleryItems.map((item) => item.id));
    [...gallerySelected].forEach((id) => { if (!existing.has(id)) gallerySelected.delete(id); });
    if (!available) { galleryBatchMode = false; gallerySelected.clear(); galleryBatchDeleteArmed = false; }
    const toggle = $("#galleryBatchToggleBtn");
    if (toggle) {
      toggle.classList.toggle("hidden", !available);
      toggle.textContent = galleryBatchMode ? "退出批量" : "批量管理";
      toggle.setAttribute("aria-pressed", String(available && galleryBatchMode));
    }
    const bar = $("#galleryBatchBar");
    if (!bar) return;
    const show = available && galleryBatchMode;
    bar.classList.toggle("hidden", !show);
    if (!show) return;
    $("#galleryBatchCount").textContent = `已选 ${gallerySelected.size} 张`;
    $("#galleryBatchDeleteBtn").textContent = galleryBatchDeleteArmed ? `再点一次确认删除（${gallerySelected.size} 张）` : "删除所选";
    $("#galleryBatchDeleteBtn").disabled = !gallerySelected.size;
    $("#galleryBatchAddTagBtn").disabled = !gallerySelected.size;
    $("#galleryBatchCategoryApplyBtn").disabled = !gallerySelected.size;
    const visible = currentGalleryVisibleItems();
    $("#galleryBatchSelectAllBtn").textContent = visible.length && visible.every((item) => gallerySelected.has(item.id)) ? "取消全选" : "全选";
    const choices = $("#galleryBatchTagChoices");
    const tags = galleryKnownTags();
    if (choices) choices.innerHTML = tags.length
      ? tags.map((tag) => `<button class="commission-tag-choice" type="button" data-gallery-batch-tag="${esc(tag)}">${esc(tag)}</button>`).join("")
      : `<span class="commission-tag-empty">保存第一枚相册标签后，这里会变成可直接点击的标签按钮</span>`;
  }

  function updateGalleryPager() {
    const pager = $("#galleryPager");
    if (!pager) return;
    const active = state.section === "gallery" && galleryItems.length > 0 && galleryView === "pages";
    pager.classList.toggle("hidden", !active);
    if (!active) return;
    const allItems = filteredGalleryItems();
    const pages = Math.max(1, Math.ceil(allItems.length / galleryPageSize));
    galleryPage = Math.max(1, Math.min(pages, galleryPage));
    $("#galleryPagerCount").textContent = `第 ${galleryPage} / ${pages} 页 · 共 ${allItems.length} 张`;
    $("#galleryPageTotal").textContent = String(pages);
    const input = $("#galleryPageInput");
    input.max = String(pages);
    input.value = String(galleryPage);
    $("#galleryPageSizeSelect").value = String(galleryPageSize);
    const atFirst = galleryPage <= 1;
    const atLast = galleryPage >= pages || !allItems.length;
    $$("#galleryPager [data-gallery-page-nav]").forEach((button) => {
      const action = button.dataset.galleryPageNav;
      button.disabled = (action === "first" || action === "prev") ? atFirst : atLast;
    });
  }

  function updateGalleryBackTop() {
    const button = $("#galleryBackTopBtn");
    if (!button) return;
    const show = state.section === "gallery" && galleryItems.length > 0 && galleryView === "masonry" && $("#content").scrollTop > 140;
    button.classList.toggle("hidden", !show);
  }

  function updateGalleryControls() {
    const active = state.section === "gallery";
    const controls = $("#galleryControls");
    if (controls) controls.classList.toggle("hidden", !active);
    $("#galleryBackTopBtn").classList.toggle("hidden", !active || galleryView !== "masonry" || $("#content").scrollTop <= 140);
    if (!active) { $("#galleryTagFilterPanel").classList.add("hidden"); return; }
    $("#galleryViewToggle").classList.toggle("hidden", !galleryItems.length);
    $$("#galleryViewToggle [data-gallery-view]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.galleryView === galleryView)));
    const categoryManageBtn = $("#galleryCategoryManageBtn");
    if (categoryManageBtn) categoryManageBtn.classList.toggle("hidden", READ_ONLY_SHARE);
    renderGalleryTagFilter();
    updateGalleryPager();
    updateGalleryBatchState();
    updateGalleryBackTop();
  }

  function refreshGalleryView() {
    renderTabs(C.sections.gallery);
    if (state.section === "gallery") renderCards();
    else updateGalleryControls();
  }

  // ---------- Customizable gallery categories (大分类) ----------
  function renderGalleryCategoryOptions() {
    const optionHtml = galleryCategories.map((name) => `<option value="${esc(name)}">${esc(name)}</option>`).join("");
    const batch = $("#galleryBatchCategorySelect");
    if (batch) {
      const previous = batch.value;
      batch.innerHTML = optionHtml;
      batch.value = galleryCategories.includes(previous) ? previous : galleryDefaultCategory();
    }
    const upload = $("#galleryUploadCategorySelect");
    if (upload) {
      const previous = upload.value;
      upload.innerHTML = `<option value="">不设置</option>${optionHtml}`;
      upload.value = previous === "" || galleryCategories.includes(previous) ? previous : "";
    }
    const detail = $("#galleryDetailCategory");
    if (detail) {
      const previous = detail.value;
      const currentItem = galleryDetailId ? galleryItems.find((item) => item.id === galleryDetailId) : null;
      detail.innerHTML = optionHtml;
      detail.value = currentItem ? galleryCategoryCanonical(currentItem.category) : (galleryCategories.includes(previous) ? previous : galleryDefaultCategory());
    }
  }

  function renderGalleryCategoryManager() {
    const list = $("#galleryCategoryList");
    if (!list) return;
    const summary = $("#galleryCategorySummary");
    if (summary) summary.textContent = `共 ${galleryCategories.length} 个大分类 · ${galleryItems.length} 张图片`;
    const error = $("#galleryCategoryError");
    if (error) {
      error.textContent = galleryCategoryError;
      error.classList.toggle("is-visible", !!galleryCategoryError);
    }
    list.innerHTML = galleryCategories.map((name, index) => {
      const count = galleryItems.filter((item) => item.category === name).length;
      const editing = galleryCategoryEditing === name;
      const armed = galleryCategoryDeleteArmed === name;
      const canDelete = galleryCategories.length > 1;
      const fallback = galleryCategories.find((item) => item !== name) || galleryDefaultCategory();
      const orb = `<span class="gallery-cat-orb gallery-cat-tone-${index % 5}" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>`;
      if (editing) {
        return `<div class="gallery-category-row is-editing" data-gallery-category-row="${esc(name)}" role="listitem">
          ${orb}
          <form class="gallery-category-rename-form" data-gallery-category-rename-form="${esc(name)}">
            <input id="galleryCategoryRenameInput" type="text" maxlength="${GALLERY_CATEGORY_MAX_NAME}" value="${esc(name)}" placeholder="新的分类名称" autocomplete="off" aria-label="「${esc(name)}」的新名称">
            <button type="submit">保存</button>
            <button type="button" data-gallery-category-rename-cancel>取消</button>
          </form>
        </div>`;
      }
      const hint = armed
        ? (count ? `确认后 ${count} 张图片会移到「${esc(fallback)}」` : "空分类，确认后删除")
        : `${count} 张图片`;
      return `<div class="gallery-category-row${armed ? " is-armed" : ""}" data-gallery-category-row="${esc(name)}" role="listitem">
        ${orb}
        <span class="gallery-cat-copy"><strong>${esc(name)}</strong><small>${hint}</small></span>
        <span class="gallery-cat-actions">
          <button type="button" data-gallery-category-rename="${esc(name)}" aria-label="重命名大分类「${esc(name)}」">改名</button>
          <button type="button" class="gallery-cat-delete${armed ? " is-armed" : ""}" data-gallery-category-delete="${esc(name)}" aria-label="${armed ? "确认删除" : "删除"}大分类「${esc(name)}」"${canDelete ? "" : " disabled"} title="${canDelete ? (count ? `删除分类，图片将移到「${esc(fallback)}」` : "删除空分类") : "至少保留一个大分类"}">${armed ? "确认删除" : "删除"}</button>
        </span>
      </div>`;
    }).join("");
  }

  function setGalleryCategoryError(message) {
    galleryCategoryError = String(message || "");
    const error = $("#galleryCategoryError");
    if (error) {
      error.textContent = galleryCategoryError;
      error.classList.toggle("is-visible", !!galleryCategoryError);
    }
  }

  function refreshGalleryCategoryUI() {
    renderGalleryCategoryOptions();
    if (state.section === "gallery") {
      renderTabs(C.sections.gallery);
      if (state.ready) renderCards();
    }
    if (!$("#galleryCategoryLayer").classList.contains("hidden")) renderGalleryCategoryManager();
  }

  function openGalleryCategoryManager(trigger) {
    if (READ_ONLY_SHARE) return;
    const layer = $("#galleryCategoryLayer");
    if (!layer) return;
    galleryCategoryEditing = "";
    galleryCategoryDeleteArmed = "";
    galleryCategoryReturnFocus = trigger instanceof HTMLElement ? trigger : document.activeElement;
    galleryCategoryError = "";
    renderGalleryCategoryManager();
    layer.classList.remove("hidden");
    requestAnimationFrame(() => {
      const input = $("#galleryCategoryNewInput");
      if (input) input.focus({ preventScroll: true });
    });
  }

  function closeGalleryCategoryManager() {
    const layer = $("#galleryCategoryLayer");
    if (!layer || layer.classList.contains("hidden")) return;
    galleryCategoryEditing = "";
    galleryCategoryDeleteArmed = "";
    galleryCategoryError = "";
    layer.classList.add("hidden");
    const target = galleryCategoryReturnFocus;
    galleryCategoryReturnFocus = null;
    if (target && target.isConnected && !target.closest(".hidden")) {
      try { target.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function validateGalleryCategoryName(raw, exceptName = "") {
    const name = cleanGalleryCategoryName(raw);
    if (!name) return { error: "请先输入大分类名称。" };
    if (name === "全部") return { error: "「全部」是保留的筛选名，请换一个名字。" };
    if (Array.from(name).length > GALLERY_CATEGORY_MAX_NAME) return { error: `大分类名称最多 ${GALLERY_CATEGORY_MAX_NAME} 个字。` };
    if (galleryCategories.some((item) => item !== exceptName && item.toLocaleLowerCase() === name.toLocaleLowerCase())) return { error: `大分类「${name}」已经存在了。` };
    return { name };
  }

  function addGalleryCategory(raw) {
    if (READ_ONLY_SHARE) return false;
    const checked = validateGalleryCategoryName(raw);
    if (checked.error) { setGalleryCategoryError(checked.error); return false; }
    if (galleryCategories.length >= GALLERY_CATEGORY_LIMIT) { setGalleryCategoryError(`最多可以建立 ${GALLERY_CATEGORY_LIMIT} 个大分类。`); return false; }
    galleryCategories.push(checked.name);
    persistGalleryCategories();
    galleryCategoryEditing = "";
    galleryCategoryDeleteArmed = "";
    galleryCategoryError = "";
    state.tab = checked.name;
    galleryPage = 1;
    gallerySelected.clear();
    galleryBatchDeleteArmed = false;
    const input = $("#galleryCategoryNewInput");
    if (input) input.value = "";
    refreshGalleryCategoryUI();
    toast(`已新增大分类「${checked.name}」。关闭管理后可上传图片并归入这一类。`);
    return true;
  }

  function renameGalleryCategory(oldName, raw) {
    if (READ_ONLY_SHARE || !galleryCategories.includes(oldName)) return false;
    const checked = validateGalleryCategoryName(raw, oldName);
    if (checked.error) { setGalleryCategoryError(checked.error); return false; }
    if (checked.name === oldName) {
      galleryCategoryEditing = "";
      galleryCategoryError = "";
      renderGalleryCategoryManager();
      return true;
    }
    const nextName = checked.name;
    galleryCategories = galleryCategories.map((item) => item === oldName ? nextName : item);
    let moved = 0;
    galleryItems.forEach((item) => { if (item.category === oldName) { item.category = nextName; moved += 1; } });
    galleryDraft.forEach((draft) => { if (draft.category === oldName) draft.category = nextName; });
    if (state.tab === oldName) state.tab = nextName;
    if (galleryDetailId) {
      const activeItem = activeGalleryItem();
      if (activeItem) renderGalleryCategoryOptions();
    }
    galleryCategoryEditing = "";
    galleryCategoryDeleteArmed = "";
    galleryCategoryError = "";
    persistGalleryCategories();
    persistGalleryMeta();
    refreshGalleryCategoryUI();
    toast(moved ? `已把大分类「${oldName}」改名为「${nextName}」，同步更新 ${moved} 张图片。` : `已把空分类「${oldName}」改名为「${nextName}」。`);
    return true;
  }

  function requestDeleteGalleryCategory(name) {
    if (READ_ONLY_SHARE || !galleryCategories.includes(name)) return;
    if (galleryCategories.length <= 1) { setGalleryCategoryError("至少需要保留一个大分类。"); return; }
    if (galleryCategoryDeleteArmed !== name) {
      galleryCategoryDeleteArmed = name;
      galleryCategoryEditing = "";
      setGalleryCategoryError("");
      renderGalleryCategoryManager();
      return;
    }
    const fallback = galleryCategories.find((item) => item !== name) || galleryDefaultCategory();
    let moved = 0;
    galleryItems.forEach((item) => { if (item.category === name) { item.category = fallback; moved += 1; } });
    galleryDraft.forEach((draft) => { if (draft.category === name) draft.category = fallback; });
    galleryCategories = galleryCategories.filter((item) => item !== name);
    if (state.tab === name) state.tab = "全部";
    if (galleryCategoryEditing === name) galleryCategoryEditing = "";
    galleryCategoryDeleteArmed = "";
    galleryCategoryError = "";
    persistGalleryCategories();
    persistGalleryMeta();
    refreshGalleryCategoryUI();
    toast(moved ? `已删除大分类「${name}」，${moved} 张图片已移到「${fallback}」。` : `已删除空分类「${name}」。`);
  }

  function goGalleryPage(action) {
    if (state.section !== "gallery" || galleryView !== "pages") return;
    const allItems = filteredGalleryItems();
    const pages = Math.max(1, Math.ceil(allItems.length / galleryPageSize));
    let next = galleryPage;
    if (action === "first") next = 1;
    else if (action === "prev") next = galleryPage - 1;
    else if (action === "next") next = galleryPage + 1;
    else if (action === "last") next = pages;
    else if (Number.isFinite(Number(action))) next = Number(action);
    galleryPage = Math.max(1, Math.min(pages, next || 1));
    gallerySelected.clear();
    galleryBatchDeleteArmed = false;
    renderCards();
    const content = $("#content");
    if (content.scrollTo) content.scrollTo({ top: 0, behavior: "smooth" }); else content.scrollTop = 0;
  }

  function galleryFileIsImage(file) { return !!file && (String(file.type || "").toLowerCase().startsWith("image/") || /\.(png|jpe?g|gif|webp|bmp|avif)$/i.test(file.name || "")); }

  function syncGalleryDraftFields() {
    $$("#galleryDraftList .gallery-draft").forEach((row) => {
      const index = Number(row.dataset.draftIndex);
      const draft = galleryDraft[index];
      if (!draft) return;
      const tagsInput = row.querySelector(".gallery-draft-tags");
      const categorySelect = row.querySelector(".gallery-draft-category");
      if (tagsInput) draft.tags = parseGalleryTags(tagsInput.value);
      if (categorySelect) draft.category = galleryCategoryCanonical(categorySelect.value);
    });
  }

  function renderGalleryDrafts() {
    const list = $("#galleryDraftList");
    const count = galleryDraft.length;
    $("#galleryUploadCount").textContent = count ? `已选择 ${count} 张图片` : "还没选择图片";
    const saveBtn = $("#galleryUploadSaveBtn");
    saveBtn.disabled = count === 0;
    saveBtn.textContent = count ? `保存 ${count} 张图片` : "保存图片";
    if (!count) {
      list.innerHTML = '<div class="commission-draft-empty">还没有选择图片。点上面的「选择图片」可以一次选多张。</div>';
      renderGalleryTagChoices();
      return;
    }
    const suggestedTags = galleryKnownTags();
    list.innerHTML = galleryDraft.map((draft, index) => `
      <div class="commission-draft gallery-draft" data-draft-index="${index}">
        <img src="${esc(draft.url)}" alt="">
        <div class="commission-draft-fields">
          <label class="gallery-draft-category-wrap"><span>大分类</span><select class="gallery-draft-category" aria-label="第 ${index + 1} 张的大分类">${galleryCategories.map((category) => `<option value="${esc(category)}"${(draft.category || galleryDefaultCategory()) === category ? " selected" : ""}>${esc(category)}</option>`).join("")}</select></label>
          <input class="gallery-draft-tags" type="text" value="${esc((draft.tags || []).join(", "))}" placeholder="自定义标签，逗号分隔" aria-label="第 ${index + 1} 张的标签">
          ${suggestedTags.length ? `<div class="commission-tag-choices compact">${suggestedTags.map((tag) => `<button class="commission-tag-choice${(draft.tags || []).includes(tag) ? " is-active" : ""}" type="button" data-gallery-draft-tag="${esc(tag)}" data-draft-index="${index}" aria-pressed="${(draft.tags || []).includes(tag)}">${esc(tag)}</button>`).join("")}</div>` : ""}
          <span class="commission-draft-file">${esc(draft.file.name)} · ${(draft.file.size / 1048576).toFixed(1)} MB</span>
        </div>
        <button class="commission-draft-remove" type="button" data-gallery-draft-remove="${index}" aria-label="移除第 ${index + 1} 张">×</button>
      </div>`).join("");
    renderGalleryTagChoices();
  }

  function openGalleryUpload() {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能上传相册图片。"); return; }
    galleryDraft = [];
    $("#galleryBulkTags").value = "";
    $("#galleryUploadCategorySelect").value = "";
    $("#galleryFilesInput").value = "";
    renderGalleryDrafts();
    $("#galleryUploadLayer").classList.remove("hidden");
  }

  function closeGalleryUpload() {
    galleryDraft.forEach((draft) => { if (draft.url) URL.revokeObjectURL(draft.url); });
    galleryDraft = [];
    $("#galleryDraftList").innerHTML = "";
    $("#galleryBulkTags").value = "";
    $("#galleryFilesInput").value = "";
    $("#galleryUploadLayer").classList.add("hidden");
  }

  function addGalleryDrafts(files) {
    let skipped = 0;
    Array.from(files || []).forEach((file) => {
      if (!galleryFileIsImage(file) || file.size > 80 * 1024 * 1024) { skipped += 1; return; }
      galleryDraft.push({ id: newGalleryId(), file, url: URL.createObjectURL(file), tags: [], category: galleryDefaultCategory() });
    });
    renderGalleryDrafts();
    if (skipped) toast(`已忽略 ${skipped} 个不支持或超过 80MB 的文件。`);
  }

  function applyGalleryBulkTags() {
    if (!galleryDraft.length) { toast("先选择要上传的图片。"); return; }
    const tags = parseGalleryTags($("#galleryBulkTags").value);
    if (!tags.length) { toast("请先填写要统一添加的标签。"); return; }
    syncGalleryDraftFields();
    galleryDraft.forEach((draft) => { draft.tags = parseGalleryTags([...(draft.tags || []), ...tags].join(",")); });
    renderGalleryDrafts();
    $("#galleryBulkTags").value = "";
    toast(`已把标签加到这批 ${galleryDraft.length} 张图片。`);
  }

  function applyGalleryUploadCategory() {
    if (!galleryDraft.length) { toast("先选择要上传的图片。"); return; }
    const category = $("#galleryUploadCategorySelect").value;
    if (!galleryCategories.includes(category)) { toast("请先选择要统一设置的大分类。"); return; }
    syncGalleryDraftFields();
    galleryDraft.forEach((draft) => { draft.category = category; });
    renderGalleryDrafts();
    toast(`已把 ${galleryDraft.length} 张图片设为大分类「${category}」。`);
  }

  async function saveGalleryDrafts() {
    if (!galleryDraft.length) return;
    syncGalleryDraftFields();
    const button = $("#galleryUploadSaveBtn");
    if (button.disabled) return;
    const drafts = galleryDraft.slice();
    button.disabled = true;
    button.textContent = "正在保存…";
    try {
      const saved = [];
      for (const draft of drafts) {
        await mediaPut(`gallery:${draft.id}`, { blob: draft.file, name: draft.file.name, type: draft.file.type || "image/png" });
        saved.push({
          id: draft.id,
          category: galleryCategoryCanonical(draft.category),
          tags: parseGalleryTags((draft.tags || []).join(",")),
          fileName: draft.file.name,
          createdAt: Date.now(),
          url: draft.url,
        });
      }
      galleryItems = [...saved, ...galleryItems];
      persistGalleryMeta();
      galleryDraft = [];
      $("#galleryDraftList").innerHTML = "";
      $("#galleryBulkTags").value = "";
      $("#galleryUploadLayer").classList.add("hidden");
      state.tab = "全部";
      if (state.section === "gallery") { renderTabs(C.sections.gallery); renderCards(); }
      updateGalleryControls();
      toast(`已上传 ${saved.length} 张相册图片。`);
    } catch (e) {
      toast("保存相册图片失败：" + (e.message || e));
      button.disabled = false;
      button.textContent = `保存 ${galleryDraft.length} 张图片`;
    }
  }

  function activeGalleryItem() { return galleryItems.find((item) => item.id === galleryDetailId) || null; }

  function openGalleryDetail(id) {
    const item = galleryItems.find((entry) => entry.id === id);
    if (!item) return;
    galleryDetailId = item.id;
    const image = $("#galleryDetailImage");
    image.src = item.url;
    image.alt = "相册图片";
    $("#galleryDetailCategory").value = galleryCategoryCanonical(item.category);
    $("#galleryDetailCategory").disabled = READ_ONLY_SHARE;
    $("#galleryDetailTags").value = (item.tags || []).join(", ");
    $("#galleryDetailTags").readOnly = READ_ONLY_SHARE;
    galleryDeletePending = false;
    const deleteBtn = $("#galleryDetailDeleteBtn");
    deleteBtn.classList.toggle("hidden", READ_ONLY_SHARE);
    deleteBtn.textContent = "删除这张图片";
    deleteBtn.classList.remove("is-confirming");
    $("#galleryDetailPinBtn").classList.toggle("hidden", READ_ONLY_SHARE);
    updateGalleryDetailPinButton(item);
    renderGalleryTagChoices();
    $("#galleryDetailLayer").classList.remove("hidden");
  }

  function closeGalleryDetail() {
    galleryDetailId = null;
    galleryDeletePending = false;
    const deleteBtn = $("#galleryDetailDeleteBtn");
    if (deleteBtn) { deleteBtn.textContent = "删除这张图片"; deleteBtn.classList.remove("is-confirming"); }
    $("#galleryDetailImage").removeAttribute("src");
    $("#galleryDetailLayer").classList.add("hidden");
  }

  function saveGalleryDetail() {
    const item = activeGalleryItem();
    if (!item || READ_ONLY_SHARE) return;
    const category = $("#galleryDetailCategory").value;
    item.category = galleryCategoryCanonical(category);
    item.tags = parseGalleryTags($("#galleryDetailTags").value);
    persistGalleryMeta();
    closeGalleryDetail();
    refreshGalleryView();
    toast("相册图片信息已保存。");
  }

  async function deleteGalleryItems(ids) {
    const targets = [...new Set(ids || [])].filter((id) => galleryItems.some((item) => item.id === id));
    if (!targets.length || READ_ONLY_SHARE) return 0;
    await Promise.all(targets.map((id) => mediaDelete(`gallery:${id}`).catch(() => {})));
    const targetSet = new Set(targets);
    galleryItems.forEach((item) => {
      if (!targetSet.has(item.id)) return;
      gallerySelected.delete(item.id);
      if (item.url && item.url.startsWith("blob:")) { try { URL.revokeObjectURL(item.url); } catch (e) {} }
    });
    galleryItems = galleryItems.filter((item) => !targetSet.has(item.id));
    if (galleryDetailId && targetSet.has(galleryDetailId)) closeGalleryDetail();
    if (galleryTagFilter && !galleryItems.some((item) => (item.tags || []).includes(galleryTagFilter))) galleryTagFilter = "";
    galleryBatchDeleteArmed = false;
    persistGalleryMeta();
    refreshGalleryView();
    return targets.length;
  }

  async function requestDeleteGalleryDetail() {
    const item = activeGalleryItem();
    if (!item || READ_ONLY_SHARE) return;
    const button = $("#galleryDetailDeleteBtn");
    if (!galleryDeletePending) {
      galleryDeletePending = true;
      button.textContent = "再点一次确认删除";
      button.classList.add("is-confirming");
      toast("再点一次「确认删除」，这张图片会从相册和游客发布包中移除。");
      return;
    }
    galleryDeletePending = false;
    const count = await deleteGalleryItems([item.id]);
    if (count) toast("已删除这张相册图片。");
  }

  function updateGalleryDetailPinButton(item) {
    const button = $("#galleryDetailPinBtn");
    if (!button || !item) return;
    const pinned = item.pinned === true;
    button.classList.toggle("is-pinned", pinned);
    button.textContent = pinned ? "★" : "☆";
    button.setAttribute("aria-pressed", String(pinned));
    button.setAttribute("aria-label", pinned ? "取消置顶这张图片" : "置顶这张图片");
    button.title = pinned ? "取消置顶" : "置顶这张图片";
  }

  function toggleGalleryPin(id) {
    if (READ_ONLY_SHARE) { toast("这是只读游客页面，不能修改置顶。"); return; }
    const item = galleryItems.find((entry) => entry.id === id);
    if (!item) return;
    if (item.pinned) { item.pinned = false; item.pinnedAt = 0; }
    else { item.pinned = true; item.pinnedAt = nextPinnedTime(galleryItems); }
    persistGalleryMeta();
    if (galleryDetailId === id) updateGalleryDetailPinButton(item);
    refreshGalleryView();
    toast(item.pinned ? "已置顶，将固定显示在相册列表最前面，不受随机排序影响。" : "已取消置顶，将随未置顶图片参与随机排序。");
  }

  async function replaceGalleryDetailImage(file) {
    const item = activeGalleryItem();
    if (!item || !file || READ_ONLY_SHARE) return;
    if (!galleryFileIsImage(file)) { toast("替换图源请选择图片文件。"); return; }
    if (file.size > 80 * 1024 * 1024) { toast("文件太大了，请控制在 80MB 以内。"); return; }
    try {
      await mediaPut(`gallery:${item.id}`, { blob: file, name: file.name, type: file.type || "image/png" });
      const oldUrl = item.url;
      item.url = URL.createObjectURL(file);
      item.fileName = file.name;
      persistGalleryMeta();
      $("#galleryDetailImage").src = item.url;
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      refreshGalleryView();
      renderGalleryTagChoices();
      toast("已替换这张相册图片的图源。");
    } catch (e) { toast("替换图源失败：" + (e.message || e)); }
  }

  function toggleGallerySelection(id) {
    if (!galleryItems.some((item) => item.id === id)) return;
    if (gallerySelected.has(id)) gallerySelected.delete(id); else gallerySelected.add(id);
    galleryBatchDeleteArmed = false;
    renderCards();
  }

  function setGalleryBatchMode(open) {
    if (READ_ONLY_SHARE) return;
    galleryBatchMode = !!open;
    gallerySelected.clear();
    galleryBatchDeleteArmed = false;
    renderCards();
  }

  function toggleAllVisibleGallery() {
    const visible = currentGalleryVisibleItems();
    const allSelected = visible.length && visible.every((item) => gallerySelected.has(item.id));
    visible.forEach((item) => { if (allSelected) gallerySelected.delete(item.id); else gallerySelected.add(item.id); });
    galleryBatchDeleteArmed = false;
    renderCards();
  }

  function applyGalleryBatchTags(explicitValue) {
    if (!gallerySelected.size) { toast("先勾选要加标签的相册图片。"); return; }
    const input = $("#galleryBatchTagInput");
    const tags = parseGalleryTags(explicitValue !== undefined ? explicitValue : (input ? input.value : ""));
    if (!tags.length) { toast("请输入一个标签，或点下方的已有标签。"); return; }
    galleryItems.forEach((item) => {
      if (gallerySelected.has(item.id)) item.tags = parseGalleryTags([...(item.tags || []), ...tags].join(","));
    });
    if (input) input.value = "";
    galleryBatchDeleteArmed = false;
    persistGalleryMeta();
    refreshGalleryView();
    toast(`已给 ${gallerySelected.size} 张相册图片添加标签：${tags.join("、")}`);
  }

  function applyGalleryBatchCategory() {
    if (!gallerySelected.size) { toast("先勾选要设置大分类的相册图片。"); return; }
    const category = $("#galleryBatchCategorySelect").value;
    if (!galleryCategories.includes(category)) return;
    galleryItems.forEach((item) => { if (gallerySelected.has(item.id)) item.category = category; });
    galleryBatchDeleteArmed = false;
    persistGalleryMeta();
    refreshGalleryView();
    toast(`已把 ${gallerySelected.size} 张相册图片设为大分类「${category}」。`);
  }

  async function requestDeleteSelectedGallery() {
    if (!gallerySelected.size) { toast("先勾选要删除的相册图片。"); return; }
    if (!galleryBatchDeleteArmed) {
      galleryBatchDeleteArmed = true;
      updateGalleryControls();
      toast(`再点一次「确认删除」，将删除选中的 ${gallerySelected.size} 张相册图片。`);
      return;
    }
    galleryBatchDeleteArmed = false;
    const count = await deleteGalleryItems([...gallerySelected]);
    if (count) toast(`已删除 ${count} 张相册图片。`);
  }

  async function setCommissionAsWallpaper() {
    const item = activeCommissionItem();
    if (!item) return;
    try {
      const file = await commissionItemFile(item);
      await saveWallpaperFile(file);
    } catch (e) {
      toast("设为主页壁纸失败：" + (e.message || e));
    }
  }

  async function setCommissionAsButtonArt() {
    const item = activeCommissionItem();
    if (!item) return;
    try {
      const file = await commissionItemFile(item);
      await saveCommissionArtFile(file);
    } catch (e) {
      toast("设为约稿按钮背景图失败：" + (e.message || e));
    }
  }

  async function saveSettingsFromForm(event) {
    event.preventDefault();
    const candidate = $("#wallpaperSelect").value;
    if (candidate === "custom" && !customWallpaperUrl) { toast("请先选择一张本地图片或视频。"); return; }
    if (candidate === "wallpaper-engine") {
      const ok = await drawWallpaper("wallpaper-engine");
      if (!ok) { toast("请先点一下“抓取小红车当前壁纸”。"); return; }
    }
    settings.wallpaper = candidate;
    settings.showClock = $("#showClockInput").checked;
    settings.showGreeting = $("#showGreetingInput").checked;
    settings.showWallpaperGrain = $("#showWallpaperGrainInput").checked;
    if (!wallpaperIsAllowed(settings.wallpaper)) settings.wallpaper = C.wallpapers[0].id;
    if (cropIsAdjustable(candidate) && draftWallpaperId === candidate) {
      settings.wallpaperCrops[candidate] = { ...draftCrop };
    }
    persistSettings();
    applySettings();
    closeLayers();
    toast("首页设置已保存。");
  }

  function resetSettings() {
    settings = Object.assign({}, C.defaults || {});
    settings.wallpaperCrops = {};
    normalizeClockSettings();
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    renderWallpaperOptions();
    applySettings();
    drawCommissionArt();
    updateCommissionArtControls();
    closeLayers();
    toast("已恢复默认外观。");
  }

  // Button feedback: three distinct interface sounds extracted from the owner's game recording.
  // The extracted filenames are historical IDs, NOT their perceived roles. The owner-confirmed mapping is:
  //   ding   (assets/sfx/shift.wav)  = the clear ringing “叮” for every ordinary click/confirm/switch/page entry
  //   rustle (assets/sfx/tap.wav)    = the “哗啦” for returning: Back, Home from elsewhere, Cancel/Close, backdrop dismiss
  //   menu   (assets/sfx/reveal.wav) = the longer, brighter special sound exclusively for opening the main menu
  // Feedback is presentation-only and never changes what the control does.
  const SFX_STORAGE_KEY = "personal-site-sfx-v1";
  const SFX_ASSETS = {
    // Gains are calibrated per recording against the measured bundled BGM library, preserving
    // restrained peaks even after swapping files to their correct perceived roles.
    ding: { src: "assets/sfx/shift.wav", gain: 0.18 },
    rustle: { src: "assets/sfx/tap.wav", gain: 0.105 },
    menu: { src: "assets/sfx/reveal.wav", gain: 0.105 }
  };
  const sfxState = {
    enabled: true, context: null, output: null, raw: {}, buffers: {}, prefetch: null,
    decoding: null, played: [], error: "",
    gains: { ding: SFX_ASSETS.ding.gain, rustle: SFX_ASSETS.rustle.gain, menu: SFX_ASSETS.menu.gain }
  };
  try {
    const savedSfx = JSON.parse(localStorage.getItem(SFX_STORAGE_KEY) || "null");
    if (savedSfx && typeof savedSfx === "object") sfxState.enabled = savedSfx.enabled !== false;
  } catch (e) {}
  window.__personalSiteSfx = sfxState;

  function persistSfxPreference() {
    try { localStorage.setItem(SFX_STORAGE_KEY, JSON.stringify({ enabled: sfxState.enabled })); } catch (e) {}
  }

  function updateSfxToggle() {
    const input = $("#sfxEnabledInput");
    if (input) input.checked = sfxState.enabled;
    const hint = $("#sfxSettingHint");
    if (hint) hint.textContent = sfxState.enabled ? "轻触、切换与弹层反馈已开启 · 已与 BGM 音量配平" : "已静音 · BGM 与按钮功能不受影响";
  }

  function sfxSetEnabled(next) {
    sfxState.enabled = !!next;
    persistSfxPreference();
    updateSfxToggle();
  }

  function sfxContext() {
    if (sfxState.context) return sfxState.context;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    try {
      const context = new AudioCtor({ latencyHint: "interactive" });
      const output = context.createGain();
      output.gain.value = 1;
      output.connect(context.destination);
      sfxState.context = context;
      sfxState.output = output;
      return context;
    } catch (e) {
      sfxState.error = String(e && e.message || e);
      return null;
    }
  }

  function sfxPrefetch() {
    if (sfxState.prefetch) return sfxState.prefetch;
    sfxState.prefetch = Promise.all(Object.keys(SFX_ASSETS).map(async (kind) => {
      try {
        const response = await fetch(SFX_ASSETS[kind].src);
        if (!response.ok) throw new Error("HTTP " + response.status);
        sfxState.raw[kind] = await response.arrayBuffer();
      } catch (e) {
        sfxState.error = "load " + kind + ": " + String(e && e.message || e);
      }
    }));
    return sfxState.prefetch;
  }

  function sfxEnsureBuffers(context) {
    if (!context) return Promise.resolve();
    if (sfxState.decoding) return sfxState.decoding;
    sfxState.decoding = sfxPrefetch().then(async () => {
      await Promise.all(Object.keys(SFX_ASSETS).map(async (kind) => {
        if (sfxState.buffers[kind] || !sfxState.raw[kind]) return;
        try {
          const decoded = await context.decodeAudioData(sfxState.raw[kind].slice(0));
          if (decoded && decoded.numberOfChannels > 0 && decoded.duration > 0) sfxState.buffers[kind] = decoded;
        } catch (e) {
          sfxState.error = "decode " + kind + ": " + String(e && e.message || e);
        }
      }));
    }).finally(() => { sfxState.decoding = null; });
    return sfxState.decoding;
  }

  function sfxUnlock() {
    const context = sfxContext();
    if (!context) return;
    if (context.state === "suspended") {
      try {
        const resuming = context.resume();
        if (resuming && typeof resuming.catch === "function") resuming.catch(() => {});
      } catch (e) {}
    }
    if (sfxState.enabled) sfxEnsureBuffers(context).catch(() => {});
  }

  function sfxEmit(kind, label = "") {
    if (!sfxState.enabled) return false;
    const asset = SFX_ASSETS[kind];
    if (!asset) return false;
    const context = sfxContext();
    if (!context || !sfxState.output) return false;
    if (context.state === "suspended") {
      try {
        const resuming = context.resume();
        if (resuming && typeof resuming.catch === "function") resuming.catch(() => {});
      } catch (e) {}
    }
    const buffer = sfxState.buffers[kind];
    if (!buffer) {
      // Audio may still be decoding on the very first gesture; finish that same request after it arrives.
      sfxEnsureBuffers(context).then(() => {
        if (sfxState.enabled && sfxState.buffers[kind]) sfxEmit(kind, label);
      }).catch(() => {});
      return false;
    }
    try {
      const source = context.createBufferSource();
      source.buffer = buffer;
      const level = context.createGain();
      level.gain.value = asset.gain;
      source.connect(level);
      level.connect(sfxState.output);
      source.onended = () => {
        try { source.disconnect(); level.disconnect(); } catch (e) {}
      };
      source.start(0);
      sfxState.played.push({ kind, label: String(label).slice(0, 48), at: Math.round(performance.now()) });
      if (sfxState.played.length > 48) sfxState.played.splice(0, sfxState.played.length - 48);
      return true;
    } catch (e) {
      sfxState.error = "play " + kind + ": " + String(e && e.message || e);
      return false;
    }
  }

  function sfxControlFromEvent(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return null;
    const control = target.closest("button, a[href], summary, select, input[type='checkbox'], input[type='radio'], input[type='button'], input[type='submit'], input[type='reset'], [role='button'], [role='tab'], [data-section], [data-action]");
    if (!control) return null;
    if (control.matches(":disabled, [aria-disabled='true']") || control.closest(".hidden, [hidden]")) return null;
    return control;
  }

  function sfxKindFor(control) {
    // The bottom-center main-menu button is the one and only control with the long, bright signature sound
    // when opening. Closing that same menu is a return gesture and uses 哗啦.
    if (control.id === "navMenu") return control.getAttribute("aria-expanded") === "true" ? "rustle" : "menu";
    // The Home disc is a return-to-home control and always uses 哗啦, just like the Back arrow.
    if (control.id === "navHome") return "rustle";
    // Back arrow, return-Home shortcuts, close/cancel buttons and inline rename cancel controls.
    if (control.id === "navBack" || control.matches("[data-action='home'], [data-gallery-tag-cancel], [data-gallery-category-rename-cancel], [data-commission-tag-cancel], [data-music-rename-cancel]")) return "rustle";
    if (/(Close|Cancel)(Btn)?$/.test(control.id || "")) return "rustle";
    return "ding";
  }

  // ---------- Pointer light feedback: tap ripple, hold charge ring, sliding ring trail ----------
  // A record of the reference: a short press emits a soft ring that expands and shifts silver → gold → rose.
  // Holding still grows a luminous inner ring that breathes until release. Sliding leaves a trail of individual
  // shrinking rings (newest white, older gold → dusky rose) along the pointer path; every ring lives independently.
  const TOUCH_FX_HOLD_DELAY = 145;
  const TOUCH_FX_DRAG_THRESHOLD = 6;
  const TOUCH_FX_TRAIL_SPACING = 18;
  const TOUCH_FX_MAX_TRAIL = 56;
  const TOUCH_FX_RIPPLE_LIFE = 360;
  const TOUCH_FX_TRAIL_LIFE = 760;
  const touchFxState = {
    layer: null, pointers: new Map(), reduced: false, motionQuery: null,
    stats: { ripple: 0, trail: 0, hold: 0 }, maxActive: 0
  };
  window.__personalSiteTouchFx = touchFxState;

  function touchFxPoint(event) {
    const app = $("#app");
    if (!app) return null;
    const rect = app.getBoundingClientRect();
    const scaleX = rect.width / app.offsetWidth || 1;
    const scaleY = rect.height / app.offsetHeight || 1;
    return { x: (event.clientX - rect.left) / scaleX, y: (event.clientY - rect.top) / scaleY };
  }

  function touchFxSpawn(kind, x, y) {
    const layer = touchFxState.layer;
    if (!layer || touchFxState.reduced) return null;
    if (kind === "trail") {
      while (layer.querySelectorAll(".touch-fx-trail").length >= TOUCH_FX_MAX_TRAIL) {
        const oldest = layer.querySelector(".touch-fx-trail");
        if (oldest) oldest.remove(); else break;
      }
    }
    const ring = document.createElement("span");
    ring.className = `touch-fx-ring touch-fx-${kind}`;
    ring.dataset.fxKind = kind;
    ring.style.left = `${x.toFixed(2)}px`;
    ring.style.top = `${y.toFixed(2)}px`;
    layer.appendChild(ring);
    touchFxState.stats[kind] = (touchFxState.stats[kind] || 0) + 1;
    const active = layer.childElementCount;
    if (active > touchFxState.maxActive) touchFxState.maxActive = active;
    if (kind !== "hold") {
      // Animation lifetimes match the CSS durations; a JS cleanup also handles background tabs.
      const life = kind === "ripple" ? TOUCH_FX_RIPPLE_LIFE : TOUCH_FX_TRAIL_LIFE;
      setTimeout(() => ring.remove(), life);
    }
    return ring;
  }

  function touchFxReleaseHold(state, animate) {
    if (!state) return;
    if (state.holdTimer) { clearTimeout(state.holdTimer); state.holdTimer = null; }
    const ring = state.holdEl;
    if (!ring) return;
    state.holdEl = null;
    if (animate && ring.isConnected && !touchFxState.reduced) {
      ring.classList.add("is-releasing");
      setTimeout(() => ring.remove(), 260);
    } else ring.remove();
  }

  function touchFxDown(event) {
    if (!event.isTrusted || touchFxState.reduced || !touchFxState.layer) return;
    // Touch drives the same engine through passive Touch Events below so a trail keeps flowing even
    // after the browser starts native panning and cancels the Pointer Events stream.
    if (event.pointerType === "touch" && !event.fromTouchEvent) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const target = event.target instanceof Element ? event.target : null;
    if (!target || !target.closest("#app")) return;
    const point = touchFxPoint(event);
    if (!point) return;
    // Defensive: a reused pointer id without a prior up must not leave an orphaned charge ring.
    const previous = touchFxState.pointers.get(event.pointerId);
    if (previous) touchFxReleaseHold(previous, false);
    const state = {
      pointerId: event.pointerId, pointerType: event.pointerType || "mouse",
      startX: point.x, startY: point.y, lastX: point.x, lastY: point.y,
      lastStampX: point.x, lastStampY: point.y,
      dragging: false, holdEl: null, holdTimer: null, accum: 0
    };
    touchFxState.pointers.set(event.pointerId, state);
    touchFxSpawn("ripple", point.x, point.y);
    state.holdTimer = setTimeout(() => {
      state.holdTimer = null;
      if (touchFxState.reduced || touchFxState.pointers.get(event.pointerId) !== state || state.dragging) return;
      state.holdEl = touchFxSpawn("hold", state.lastX, state.lastY);
      state.lastStampX = state.lastX; state.lastStampY = state.lastY;
    }, TOUCH_FX_HOLD_DELAY);
  }

  function touchFxMove(event) {
    const state = touchFxState.pointers.get(event.pointerId);
    if (!state || touchFxState.reduced) return;
    const point = touchFxPoint(event);
    if (!point) return;
    const dx = point.x - state.lastX;
    const dy = point.y - state.lastY;
    const segment = Math.hypot(dx, dy);
    if (!state.dragging && Math.hypot(point.x - state.startX, point.y - state.startY) >= TOUCH_FX_DRAG_THRESHOLD) {
      state.dragging = true;
      touchFxReleaseHold(state, true);
      state.accum = 0;
    }
    if (state.dragging) {
      let travelled = 0;
      // Distance-based stamps produce an even, reference-like beaded trail even at high mouse speeds.
      while (state.accum + (segment - travelled) >= TOUCH_FX_TRAIL_SPACING && segment > 0.001) {
        const step = TOUCH_FX_TRAIL_SPACING - state.accum;
        travelled += step;
        const t = Math.min(1, travelled / segment);
        const x = state.lastX + dx * t;
        const y = state.lastY + dy * t;
        touchFxSpawn("trail", x, y);
        state.lastStampX = x; state.lastStampY = y;
        state.accum = 0;
      }
      state.accum += Math.max(0, segment - travelled);
    }
    state.lastX = point.x;
    state.lastY = point.y;
  }

  function touchFxEnd(event) {
    const state = touchFxState.pointers.get(event.pointerId);
    if (!state) return;
    touchFxState.pointers.delete(event.pointerId);
    touchFxReleaseHold(state, true);
    if (state.dragging && !touchFxState.reduced) {
      const gap = Math.hypot(state.lastX - state.lastStampX, state.lastY - state.lastStampY);
      if (gap >= 2.2) touchFxSpawn("trail", state.lastX, state.lastY);
    }
  }

  function touchFxClearAll() {
    for (const state of touchFxState.pointers.values()) touchFxReleaseHold(state, false);
    touchFxState.pointers.clear();
  }

  // Passive Touch Events mirror each changed finger into the generic pointer engine above.
  // They never call preventDefault and never change touch-action, so page scrolling stays native.
  function touchFxTouchStart(event) {
    if (!event.isTrusted || touchFxState.reduced || !touchFxState.layer) return;
    const target = event.target instanceof Element ? event.target : null;
    if (!target || !target.closest("#app")) return;
    for (const finger of event.changedTouches) {
      touchFxDown({ isTrusted: event.isTrusted, pointerId: "touch:" + finger.identifier, pointerType: "touch",
        button: 0, target, clientX: finger.clientX, clientY: finger.clientY, fromTouchEvent: true });
    }
  }

  function touchFxTouchMove(event) {
    if (!event.isTrusted || touchFxState.reduced) return;
    for (const finger of event.changedTouches) {
      touchFxMove({ pointerId: "touch:" + finger.identifier, pointerType: "touch", clientX: finger.clientX, clientY: finger.clientY });
    }
  }

  function touchFxTouchEnd(event) {
    if (!event.isTrusted) return;
    for (const finger of event.changedTouches) {
      touchFxEnd({ pointerId: "touch:" + finger.identifier, pointerType: "touch" });
    }
  }

  function initTouchFeedback() {
    const layer = $("#touchFxLayer");
    if (!layer) return;
    touchFxState.layer = layer;
    if (window.matchMedia) {
      touchFxState.motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      touchFxState.reduced = touchFxState.motionQuery.matches;
      const syncMotion = (event) => {
        touchFxState.reduced = event.matches;
        if (touchFxState.reduced) touchFxClearAll();
      };
      if (typeof touchFxState.motionQuery.addEventListener === "function") touchFxState.motionQuery.addEventListener("change", syncMotion);
      else if (typeof touchFxState.motionQuery.addListener === "function") touchFxState.motionQuery.addListener(syncMotion);
    }
    document.addEventListener("pointerdown", touchFxDown, { capture: true, passive: true });
    window.addEventListener("pointermove", touchFxMove, { capture: true, passive: true });
    window.addEventListener("pointerup", touchFxEnd, { capture: true, passive: true });
    window.addEventListener("pointercancel", touchFxEnd, { capture: true, passive: true });
    document.addEventListener("touchstart", touchFxTouchStart, { capture: true, passive: true });
    window.addEventListener("touchmove", touchFxTouchMove, { capture: true, passive: true });
    window.addEventListener("touchend", touchFxTouchEnd, { capture: true, passive: true });
    window.addEventListener("touchcancel", touchFxTouchEnd, { capture: true, passive: true });
    window.addEventListener("blur", touchFxClearAll);
  }

  function initSfx() {
    updateSfxToggle();
    document.addEventListener("pointerdown", (event) => { if (event.isTrusted) sfxUnlock(); }, true);
    window.addEventListener("keydown", (event) => {
      if (event.isTrusted && (event.key === "Enter" || event.key === " ")) sfxUnlock();
    }, true);
    document.addEventListener("click", (event) => {
      if (!event.isTrusted) return;
      const control = sfxControlFromEvent(event);
      if (control) {
        if (control.id === "sfxEnabledInput") return;
        sfxEmit(sfxKindFor(control), control.getAttribute("aria-label") || control.id || control.dataset.action || control.dataset.section || control.textContent.trim().replace(/\s+/g, " "));
        return;
      }
      // Clicking the scrim / dialog backdrop returns/dismisses, so it uses the rustling 哗啦.
      const target = event.target instanceof Element ? event.target : null;
      if (target && target.matches(".layer, .menu-scrim")) sfxEmit("rustle", "dismiss backdrop");
    }, true);
    const sfxCheckbox = $("#sfxEnabledInput");
    if (sfxCheckbox) sfxCheckbox.addEventListener("change", () => {
      if (!sfxCheckbox.checked) {
        // Audible confirmation while switching off; switching on previews ding afterwards.
        sfxEmit("ding", "sound off");
        sfxSetEnabled(false);
      } else {
        sfxSetEnabled(true);
        sfxUnlock();
        sfxEmit("ding", "sound on");
      }
    });
    sfxPrefetch();
    if (sfxState.enabled) {
      const context = sfxContext();
      if (context) sfxEnsureBuffers(context).catch(() => {});
    }
  }

  function updateClockSettingsEntry() {
    const label = $("#clockCurrentLabel");
    if (!label) return;
    const style = CLOCK_STYLES[clockStyleIndex(settings.clockStyle)];
    label.textContent = `${style.name} · ${style.themes[settings.clockColor].name}`;
  }

  function clockSwatchBackground(style, theme) {
    // Game swatches are diagonal two-tone discs. The vivid fill sits on the lit half;
    // the pale (or deep, for the second row) partner color sits on the other half.
    if (style.id === "banner") return `linear-gradient(315deg, ${theme.secondary} 0 49.6%, transparent 50%), ${theme.gradient}`;
    if (style.id === "vertical") return `linear-gradient(135deg, ${theme.secondary} 0 49.6%, transparent 50%), ${theme.gradient}`;
    return `linear-gradient(135deg, ${theme.secondary} 0 49.6%, ${theme.primary} 50% 100%)`;
  }

  function renderClockPicker() {
    if (!clockDraft) return;
    const style = CLOCK_STYLES[clockDraft.styleIndex];
    const theme = style.themes[clockDraft.colorIndex];
    renderClockInto($("#clockPreview"), clockDraft.styleIndex, clockDraft.colorIndex, clockNow);
    const dots = $("#clockDots");
    dots.innerHTML = CLOCK_STYLES.map((item, index) => `<span class="clock-dot${index === clockDraft.styleIndex ? " is-active" : ""}" title="${esc(item.name)}"></span>`).join("");
    const swatches = $("#clockSwatches");
    swatches.setAttribute("aria-label", `${style.name}的可选配色`);
    swatches.innerHTML = style.themes.map((item, index) => {
      const checked = index === clockDraft.colorIndex;
      return `<button class="clock-swatch" type="button" role="radio" aria-checked="${checked}" aria-label="${esc(style.name)} · ${esc(item.name)}" title="${esc(item.name)}" data-clock-color="${index}"><span class="clock-swatch-dot" style="background:${clockSwatchBackground(style, item)}"></span></button>`;
    }).join("");
    $("#clockDialog").setAttribute("aria-label", `时钟自定义：${style.name}，${theme.name}`);
  }

  function openClockPicker(trigger) {
    const layer = $("#clockLayer");
    if (!layer) return;
    clockReturnFocus = trigger instanceof HTMLElement ? trigger : document.activeElement;
    clockDraft = { styleIndex: clockStyleIndex(settings.clockStyle), colorIndex: settings.clockColor };
    renderClockPicker();
    layer.classList.remove("hidden");
    requestAnimationFrame(() => {
      const next = $("#clockNextBtn");
      if (next) next.focus({ preventScroll: true });
    });
  }

  function closeClockPicker() {
    const layer = $("#clockLayer");
    if (!layer || layer.classList.contains("hidden")) return;
    clockDraft = null;
    layer.classList.add("hidden");
    const target = clockReturnFocus;
    clockReturnFocus = null;
    if (target && target.isConnected && !target.closest(".hidden")) {
      try { target.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function moveClockStyle(delta) {
    if (!clockDraft) return;
    // Keep the chosen color row and index while flipping faces, as the game does while browsing.
    clockDraft.styleIndex = (clockDraft.styleIndex + delta + CLOCK_STYLES.length) % CLOCK_STYLES.length;
    renderClockPicker();
  }

  function applyClockDraft() {
    if (!clockDraft) return;
    const style = CLOCK_STYLES[clockDraft.styleIndex];
    const theme = style.themes[clockDraft.colorIndex];
    settings.clockStyle = style.id;
    settings.clockColor = clockDraft.colorIndex;
    persistSettings();
    applySettings();
    closeClockPicker();
    toast(`时钟已更换为「${style.name} · ${theme.name}」。`);
  }

  function initClockPicker() {
    const layer = $("#clockLayer");
    if (!layer) return;
    $("#heroClock").addEventListener("click", () => openClockPicker($("#heroClock")));
    $("#clockStyleOpenBtn").addEventListener("click", () => openClockPicker($("#clockStyleOpenBtn")));
    $("#clockPrevBtn").addEventListener("click", () => moveClockStyle(-1));
    $("#clockNextBtn").addEventListener("click", () => moveClockStyle(1));
    $("#clockCancelBtn").addEventListener("click", closeClockPicker);
    $("#clockOkBtn").addEventListener("click", applyClockDraft);
    layer.addEventListener("click", (event) => { if (event.target === event.currentTarget) closeClockPicker(); });
    layer.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        moveClockStyle(event.key === "ArrowLeft" ? -1 : 1);
      }
    });
    $("#clockSwatches").addEventListener("click", (event) => {
      if (!clockDraft) return;
      const button = event.target.closest("[data-clock-color]");
      if (!button) return;
      const index = Number(button.dataset.clockColor);
      if (!Number.isInteger(index) || index < 0 || index >= CLOCK_STYLES[clockDraft.styleIndex].themes.length) return;
      const keyboardPick = event.detail === 0;
      clockDraft.colorIndex = index;
      renderClockPicker();
      if (keyboardPick) {
        const next = $("#clockSwatches [data-clock-color='" + index + "']");
        if (next) next.focus({ preventScroll: true });
      }
    });
  }

  function handleAction(el) {
    if (el.dataset.section) { openSection(el.dataset.section); return; }
    if (el.dataset.action === "quick-panel") { openQuickPanel(); return; }
    if (el.dataset.action === "editor") { openContentEditor(); return; }
    if (el.dataset.action === "share-export") { publishGuestSite(); return; }
    if (el.dataset.action === "settings") { openSettings(); return; }
    if (el.dataset.action === "home") { goHome(); return; }
  }

  function bindEvents() {
    $("#settingsBtn").addEventListener("click", openSettings);
    $("#musicBtn").addEventListener("click", openMusicPlayer);
    $("#editorCloseBtn").addEventListener("click", requestCloseEditor);
    $("#contentEditorLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) requestCloseEditor(); });
    $("#editorDiscardBtn").addEventListener("click", discardEditorChanges);
    $("#editorSaveBtn").addEventListener("click", saveEditorContent);
    $("#editorTabs").addEventListener("click", (event) => {
      const button = event.target.closest("[data-editor-tab]");
      if (!button || editorState.status !== "ready" || editorState.saving) return;
      editorState.activeTab = button.dataset.editorTab || "site";
      editorState.error = "";
      renderEditor();
      $("#editorBody").scrollTop = 0;
    });
    $("#editorBody").addEventListener("input", handleEditorInput);
    $("#editorBody").addEventListener("change", handleEditorInput);
    $("#editorBody").addEventListener("click", handleEditorBodyClick);
    $("#ocEditBtn").addEventListener("click", () => { if (state.ocId) openOcEditor(state.ocId); });
    $("#ocIntroCard").addEventListener("click", () => { if (state.ocId) openOcEditor(state.ocId, "images"); });
    $("#ocArtEditBtn").addEventListener("click", startOcArtPlacement);
    $("#ocArtScaleOutBtn").addEventListener("click", () => updateOcArtScale((ocArtPlacement ? ocArtPlacement.layout.scale : 100) - 10));
    $("#ocArtScaleInBtn").addEventListener("click", () => updateOcArtScale((ocArtPlacement ? ocArtPlacement.layout.scale : 100) + 10));
    $("#ocArtScaleInput").addEventListener("input", (event) => updateOcArtScale(Number(event.target.value)));
    $("#ocArtResetBtn").addEventListener("click", () => {
      if (!ocArtPlacement) return;
      ocArtPlacement.layout = defaultOcArtLayout();
      applyOcDetailArtLayout(ocArtPlacement.layout);
    });
    $("#ocArtCancelBtn").addEventListener("click", cancelOcArtPlacement);
    $("#ocArtSaveBtn").addEventListener("click", () => finishOcArtPlacement(true));
    $("#ocDetailStage").addEventListener("pointerdown", handleOcArtPointerDown);
    window.addEventListener("pointermove", handleOcArtPointerMove);
    window.addEventListener("pointerup", handleOcArtPointerUp);
    window.addEventListener("pointercancel", handleOcArtPointerUp);
    $("#ocDetailStage").addEventListener("wheel", handleOcArtWheel, { passive: false });
    $("#ocVariantBtn").addEventListener("click", (event) => {
      event.stopPropagation();
      const menu = $("#ocVariantMenu");
      const show = menu.classList.contains("hidden");
      menu.classList.toggle("hidden", !show);
      $("#ocVariantBtn").setAttribute("aria-expanded", String(show));
    });
    $("#ocVariantMenu").addEventListener("click", (event) => {
      const option = event.target.closest("[data-oc-variant]");
      if (!option) return;
      const nextVariantId = option.dataset.ocVariant;
      const profile = state.ocId ? ocProfileById(state.ocId) : null;
      if (!profile || !profile.variants.some((variant) => variant.id === nextVariantId)) return;
      state.ocVariantId = nextVariantId;
      profile.selectedVariantId = nextVariantId;
      persistOcProfiles();
      renderOcDetail();
    });
    document.addEventListener("click", (event) => {
      if (event.target.closest(".oc-variant-picker")) return;
      const menu = $("#ocVariantMenu");
      if (menu) menu.classList.add("hidden");
      const button = $("#ocVariantBtn");
      if (button) button.setAttribute("aria-expanded", "false");
    });
    $("#ocDetailView").addEventListener("click", (event) => {
      const action = event.target.closest("[data-oc-action]");
      if (action) toast(`「${action.dataset.ocAction}」是占位按钮，暂时没有接入实际内容。`);
    });
    $("#ocEditorCloseBtn").addEventListener("click", requestCloseOcEditor);
    $("#ocEditorCancelBtn").addEventListener("click", closeOcEditorImmediately);
    $("#ocEditorSaveBtn").addEventListener("click", saveOcEditor);
    $("#ocEditorLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) requestCloseOcEditor(); });
    $("#ocEditorTabs").addEventListener("click", (event) => {
      const button = event.target.closest("[data-oc-editor-tab]");
      if (!button || !ocEditorState.open || ocEditorState.saving) return;
      ocEditorState.activeTab = button.dataset.ocEditorTab || "basic";
      ocEditorState.error = "";
      ocEditorResetPendingDelete();
      renderOcEditor();
      $("#ocEditorBody").scrollTop = 0;
    });
    $("#ocEditorBody").addEventListener("input", handleOcEditorInput);
    $("#ocEditorBody").addEventListener("click", handleOcEditorBodyClick);
    $("#ocImageFileInput").addEventListener("change", handleOcImageFileChange);
    $("#musicCloseBtn").addEventListener("click", closeMusicPlayer);
    $("#musicAutoBtn").addEventListener("click", () => {
      if (musicState.autoSeason) {
        musicState.autoSeason = false;
        persistMusicState();
        updateMusicDock();
        toast("已切换为手动选曲。");
        return;
      }
      musicState.autoSeason = true;
      const target = seasonalMusicTrack();
      if (target) {
        selectMusicTrack(target.id, true);
        toast(`已开启季节·昼夜自动选曲：${musicSeasonKey()}。`);
      } else {
        persistMusicState();
        updateMusicDock();
        toast(`没有找到「${musicSeasonKey()}」对应的曲目。`);
      }
    });
    $$("[data-music-filter]").forEach((button) => button.addEventListener("click", () => setMusicFilter(button.dataset.musicFilter)));
    $("#musicAddBtn").addEventListener("click", () => $("#musicFilesInput").click());
    $("#musicFilesInput").addEventListener("change", (event) => {
      const files = Array.from(event.target.files || []);
      event.target.value = "";
      if (files.length) addMusicFiles(files);
    });
    $("#musicList").addEventListener("click", (event) => {
      if (event.target.closest("[data-music-add]")) { $("#musicFilesInput").click(); return; }
      const rename = event.target.closest("[data-music-rename]");
      if (rename) { beginMusicRename(rename.dataset.musicRename); return; }
      if (event.target.closest("[data-music-rename-cancel]")) { cancelMusicRename(); return; }
      const remove = event.target.closest("[data-music-delete]");
      if (remove) { deleteUploadedMusic(remove.dataset.musicDelete); return; }
      const fav = event.target.closest("[data-music-fav]");
      if (fav) { toggleMusicFavorite(fav.dataset.musicFav); return; }
      const play = event.target.closest("[data-music-play]");
      if (play) {
        if (musicState.currentId === play.dataset.musicPlay) toggleMusicPlayback();
        else {
          musicState.autoSeason = false;
          selectMusicTrack(play.dataset.musicPlay, true);
        }
      }
    });
    $("#musicList").addEventListener("submit", (event) => {
      const form = event.target.closest("[data-music-rename-form]");
      if (!form) return;
      event.preventDefault();
      const input = form.querySelector("[data-music-rename-input]");
      renameUploadedMusic(form.dataset.musicRenameForm, input ? input.value : "");
    });
    $("#musicList").addEventListener("keydown", (event) => {
      if (event.key === "Escape" && event.target.closest("[data-music-rename-input]")) {
        event.preventDefault();
        event.stopPropagation();
        cancelMusicRename();
      }
    });
    $("#musicNowFav").addEventListener("click", () => { if (musicState.currentId) toggleMusicFavorite(musicState.currentId); });
    $("#musicPlayBtn").addEventListener("click", toggleMusicPlayback);
    $("#musicPrevBtn").addEventListener("click", () => moveMusic(-1));
    $("#musicNextBtn").addEventListener("click", () => moveMusic(1));
    $("#musicRepeatBtn").addEventListener("click", () => {
      musicState.repeat = musicState.repeat === "one" ? "all" : "one";
      musicState.repeatChosen = true;
      persistMusicState();
      updateMusicDock();
      toast(musicState.repeat === "one" ? "已切换为单曲循环。" : "已切换为列表循环。");
    });
    $("#musicVolume").addEventListener("input", (event) => setMusicVolume(event.target.value));
    $("#musicSeek").addEventListener("input", (event) => {
      const audio = $("#musicAudio");
      if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = audio.duration * Number(event.target.value) / 1000;
    });
    const musicAudio = $("#musicAudio");
    musicAudio.addEventListener("play", () => { updateMusicPlayButton(); updateMusicProgress(); });
    musicAudio.addEventListener("pause", updateMusicPlayButton);
    musicAudio.addEventListener("timeupdate", updateMusicProgress);
    musicAudio.addEventListener("loadedmetadata", updateMusicProgress);
    musicAudio.addEventListener("ended", handleMusicEnded);

    [$("#primaryCard"), $("#secondaryCard")].forEach((button) => {
      button.addEventListener("click", () => openSection(button.dataset.section));
    });

    $("#bannerRow").addEventListener("click", (event) => {
      const pending = event.target.closest("[data-placeholder-promo]");
      if (pending) { toast(pending.dataset.placeholderPromo); return; }
      const button = event.target.closest("[data-section]");
      if (button) openSection(button.dataset.section);
    });

    $("#quickGrid").addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (button) handleAction(button);
    });

    $("#quickPanelGrid").addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.action === "settings") { openSettings(); return; }
      handleAction(button);
    });

    $("#quickPanelClose").addEventListener("click", closeLayers);
    $("#quickPanelLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeLayers(); });
    $("#menuScrim").addEventListener("click", () => { if (state.menuOpen) setMainMenuState(false); });
    $("#settingsLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeLayers(); });
    $("#settingsCancel").addEventListener("click", closeLayers);
    $("#settingsForm").addEventListener("submit", saveSettingsFromForm);
    $("#settingsReset").addEventListener("click", resetSettings);
    $("#themeAssetControls").addEventListener("click", (event) => {
      const cropVideo = event.target.closest("[data-theme-asset-crop]");
      if (cropVideo) {
        openCropLayer(cropVideo.dataset.themeAssetCrop).catch(() => toast("读取视频失败，请重新选择视频。"));
        return;
      }
      const commissionPick = event.target.closest("[data-theme-asset-pick-commission]");
      if (commissionPick) {
        const key = commissionPick.dataset.themeAssetPickCommission;
        openCommissionPicker((file) => saveThemeAssetFile(file, key));
        return;
      }
      const pick = event.target.closest("[data-theme-asset-pick]");
      if (pick) {
        themeAssetPickKey = pick.dataset.themeAssetPick;
        const input = $("#themeAssetFile");
        input.value = "";
        input.click();
        return;
      }
      const reset = event.target.closest("[data-theme-asset-reset]");
      if (reset) resetThemeAsset(reset.dataset.themeAssetReset);
    });
    $("#themeAssetFile").addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) saveThemeAssetFile(file);
    });
    $("#wallpaperPickCommissionBtn").addEventListener("click", () => openCommissionPicker((file) => saveWallpaperFile(file)));
    $("#commissionArtPickCommissionBtn").addEventListener("click", () => openCommissionPicker((file) => saveCommissionArtFile(file)));
    $("#commissionPickCloseBtn").addEventListener("click", closeCommissionPicker);
    $("#commissionPickLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeCommissionPicker(); });
    $("#commissionPickGrid").addEventListener("click", (event) => {
      const card = event.target.closest("[data-commission-pick-id]");
      if (card) chooseCommissionForImage(card.dataset.commissionPickId);
    });
    $("#commissionPickPrevBtn").addEventListener("click", () => changeCommissionPickPage(-1));
    $("#commissionPickNextBtn").addEventListener("click", () => changeCommissionPickPage(1));
    $("#novelAddCardBtn").addEventListener("click", () => openNovelStudio(null));
    $("#novelStudioCloseBtn").addEventListener("click", () => closeNovelStudio());
    $("#novelStudioCancelBtn").addEventListener("click", () => closeNovelStudio(true));
    $("#novelStudioSaveBtn").addEventListener("click", saveNovelStudio);
    $("#novelStudioDeleteBtn").addEventListener("click", deleteNovelProfile);
    $("#novelStudioLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeNovelStudio(); });
    $("#novelStudioBody").addEventListener("input", handleNovelStudioInput);
    $("#novelStudioBody").addEventListener("click", handleNovelStudioClick);
    $("#novelStudioBody").addEventListener("mousedown", (event) => { if (event.target.closest(".novel-rt-toolbar")) event.preventDefault(); });
    $("#novelStudioBody").addEventListener("mousedown", (event) => {
      if (event.button !== 0) return;
      const rail = event.target.closest(".novel-chapter-carousel");
      if (!rail) return;
      novelCarouselDrag = { rail, startX: event.clientX, startScroll: rail.scrollLeft, moved: false };
    });
    window.addEventListener("mousemove", (event) => {
      const drag = novelCarouselDrag;
      if (!drag) return;
      const dx = event.clientX - drag.startX;
      if (!drag.moved && Math.abs(dx) > 5) {
        drag.moved = true;
        drag.rail.classList.add("is-dragging");
      }
      if (drag.moved) {
        drag.rail.scrollLeft = drag.startScroll - dx;
        event.preventDefault();
      }
    });
    window.addEventListener("mouseup", () => {
      const drag = novelCarouselDrag;
      if (!drag) return;
      if (drag.moved) novelCarouselDraggedAt = performance.now();
      drag.rail.classList.remove("is-dragging");
      novelCarouselDrag = null;
    });
    $("#novelStudioBody").addEventListener("click", (event) => {
      if (performance.now() - novelCarouselDraggedAt < 260 && event.target.closest(".novel-chapter-carousel")) {
        event.preventDefault();
        event.stopPropagation();
        novelCarouselDraggedAt = 0;
      }
    }, true);
    $("#novelStudioBody").addEventListener("wheel", (event) => {
      if (event.ctrlKey) return;
      const rail = event.target.closest(".novel-chapter-carousel");
      if (!rail) return;
      const max = rail.scrollWidth - rail.clientWidth;
      if (max <= 0 || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      if ((event.deltaY > 0 && rail.scrollLeft >= max - 1) || (event.deltaY < 0 && rail.scrollLeft <= 1)) return;
      event.preventDefault();
      rail.scrollLeft = Math.max(0, Math.min(max, rail.scrollLeft + event.deltaY));
    }, { passive: false });
    $("#novelImageFileInput").addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) saveNovelImageFile(file);
    });
    $("#wallpaperUploadBtn").addEventListener("click", () => $("#wallpaperFile").click());
    $("#wallpaperFile").addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) saveWallpaperFile(file);
    });
    $("#wallpaperEngineBtn").addEventListener("click", captureWallpaperEngine);
    $("#wallpaperSelect").addEventListener("change", (event) => syncDraftWallpaper(event.target.value));
    $("#wallpaperCropBtn").addEventListener("click", () => openCropLayer($("#wallpaperSelect").value));
    $("#commissionArtUploadBtn").addEventListener("click", () => $("#commissionArtFile").click());
    $("#commissionArtFile").addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) saveCommissionArtFile(file);
    });
    $("#commissionArtCropBtn").addEventListener("click", () => openCropLayer("commission-art"));
    $("#ocSharedBgUploadBtn").addEventListener("click", () => {
      const input = $("#ocSharedBgFile");
      input.value = "";
      input.click();
    });
    $("#ocSharedBgFile").addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) saveOcSharedBackgroundFile(file);
    });
    $("#ocSharedBgPickCommissionBtn").addEventListener("click", () => openCommissionPicker((file) => saveOcSharedBackgroundFile(file)));
    $("#ocSharedBgResetBtn").addEventListener("click", resetOcSharedBackground);
    $("#cropZoomInBtn").addEventListener("click", () => {
      draftCrop.zoom = Math.min(CROP_MAX_ZOOM, draftCrop.zoom + 10);
      updateCropView();
    });
    $("#cropZoomOutBtn").addEventListener("click", () => {
      draftCrop.zoom = Math.max(CROP_MIN_ZOOM, draftCrop.zoom - 10);
      updateCropView();
    });
    $("#cropZoomResetBtn").addEventListener("click", () => {
      draftCrop = cropDefaultFor(draftWallpaperId);
      updateCropView();
    });
    $("#cropRotationInput").addEventListener("input", (event) => {
      draftCrop.rotation = normalizedCropRotation(event.target.value);
      updateCropView();
    });
    const rotateCropBy = (degrees) => {
      draftCrop.rotation = normalizedCropRotation(draftCrop.rotation + degrees);
      updateCropView();
    };
    $("#cropRotateLeftBtn").addEventListener("click", () => rotateCropBy(-5));
    $("#cropRotateRightBtn").addEventListener("click", () => rotateCropBy(5));
    $("#cropApplyBtn").addEventListener("click", applyCropLayer);
    $("#cropCancelBtn").addEventListener("click", closeCropLayer);
    $("#cropLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeCropLayer(); });
    const cropPreview = $("#wallpaperCropFrame");
    cropPreview.addEventListener("wheel", (event) => {
      if (!cropIsAdjustable(draftWallpaperId)) return;
      event.preventDefault();
      draftCrop.zoom = Math.max(CROP_MIN_ZOOM, Math.min(CROP_MAX_ZOOM, draftCrop.zoom + (event.deltaY < 0 ? 10 : -10)));
      updateCropView();
    }, { passive: false });
    cropPreview.addEventListener("pointerdown", (event) => {
      if (!cropIsAdjustable(draftWallpaperId)) return;
      const overflow = cropOverflowAtZoom();
      const rotationRad = normalizedCropRotation(draftCrop.rotation) * Math.PI / 180;
      cropDrag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        rect: cropPreview.getBoundingClientRect(),
        baseX: draftCrop.x,
        baseY: draftCrop.y,
        overflowW: overflow ? overflow.width : 1,
        overflowH: overflow ? overflow.height : 1,
        rotationRad,
        rotationScale: cropRotationScale(cropPreview.clientWidth, cropPreview.clientHeight, draftCrop.rotation),
      };
      cropPreview.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    cropPreview.addEventListener("pointermove", (event) => {
      if (!cropDrag || event.pointerId !== cropDrag.pointerId) return;
      const fx = (event.clientX - cropDrag.startX) / cropDrag.rect.width;
      const fy = (event.clientY - cropDrag.startY) / cropDrag.rect.height;
      const cos = Math.cos(cropDrag.rotationRad);
      const sin = Math.sin(cropDrag.rotationRad);
      const aspect = cropDrag.rect.width / cropDrag.rect.height;
      const localX = (fx * cos + fy / aspect * sin) / cropDrag.rotationScale;
      const localY = (-fx * aspect * sin + fy * cos) / cropDrag.rotationScale;
      const safeW = Math.abs(cropDrag.overflowW) > 0.0001 ? cropDrag.overflowW : 1;
      const safeH = Math.abs(cropDrag.overflowH) > 0.0001 ? cropDrag.overflowH : 1;
      draftCrop.x = Math.max(0, Math.min(100, Math.round(cropDrag.baseX - localX * 100 / safeW)));
      draftCrop.y = Math.max(0, Math.min(100, Math.round(cropDrag.baseY - localY * 100 / safeH)));
      updateCropView();
    });
    ["pointerup", "pointercancel"].forEach((name) => cropPreview.addEventListener(name, () => { cropDrag = null; }));

    const cropHandle = $("#cropTransformHandle");
    cropHandle.addEventListener("pointerdown", (event) => {
      if (!cropIsAdjustable(draftWallpaperId) || draftWallpaperId === "commission-art") return;
      const rect = cropPreview.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      cropTransformDrag = {
        pointerId: event.pointerId,
        centerX,
        centerY,
        startDistance: Math.max(1, Math.hypot(dx, dy)),
        startZoom: draftCrop.zoom,
        startRotation: draftCrop.rotation,
        lastAngle: angle,
        accumulatedAngle: 0,
      };
      cropHandle.setPointerCapture(event.pointerId);
      event.preventDefault();
      event.stopPropagation();
    });
    cropHandle.addEventListener("pointermove", (event) => {
      const drag = cropTransformDrag;
      if (!drag || event.pointerId !== drag.pointerId) return;
      event.preventDefault();
      const dx = event.clientX - drag.centerX;
      const dy = event.clientY - drag.centerY;
      const distance = Math.max(1, Math.hypot(dx, dy));
      draftCrop.zoom = Math.max(CROP_MIN_ZOOM, Math.min(CROP_MAX_ZOOM, Math.round(drag.startZoom * distance / drag.startDistance)));
      const angle = Math.atan2(dy, dx);
      let delta = angle - drag.lastAngle;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      drag.accumulatedAngle += delta;
      drag.lastAngle = angle;
      draftCrop.rotation = normalizedCropRotation(drag.startRotation + drag.accumulatedAngle * 180 / Math.PI);
      updateCropView();
    });
    ["pointerup", "pointercancel"].forEach((name) => cropHandle.addEventListener(name, (event) => {
      if (cropTransformDrag && cropTransformDrag.pointerId === event.pointerId) cropTransformDrag = null;
    }));

    $("#sectionTabs").addEventListener("click", (event) => {
      const button = event.target.closest("[data-tab]");
      if (!button || !state.section) return;
      state.tab = button.dataset.tab;
      if (state.section === "gallery") {
        galleryPage = 1;
        gallerySelected.clear();
        galleryBatchDeleteArmed = false;
      }
      renderTabs(C.sections[state.section]);
      if (state.ready) renderCards();
    });
    $("#sectionSearch").addEventListener("input", (event) => {
      state.query = event.target.value || "";
      if (state.section === "commissions") commissionPage = 1;
      if (state.ready) renderCards();
    });
    $("#commissionViewToggle").addEventListener("click", (event) => {
      const button = event.target.closest("[data-commission-view]");
      if (!button) return;
      commissionView = button.dataset.commissionView === "pages" ? "pages" : "masonry";
      commissionPage = 1;
      commissionSelected.clear();
      commissionBatchDeleteArmed = false;
      try { localStorage.setItem(COMMISSION_VIEW_KEY, commissionView); } catch (e) {}
      updateCommissionControls();
      if (state.section === "commissions" && state.ready) renderCards();
    });
    $("#commissionPager").addEventListener("click", (event) => {
      const button = event.target.closest("[data-commission-page-nav]");
      if (button) goCommissionPage(button.dataset.commissionPageNav);
    });
    $("#commissionPageSizeSelect").addEventListener("change", (event) => {
      const value = Number(event.target.value);
      if (![12, 20, 40, 60].includes(value)) return;
      commissionPageSize = value;
      commissionPage = 1;
      commissionSelected.clear();
      commissionBatchDeleteArmed = false;
      try { localStorage.setItem(COMMISSION_PAGE_SIZE_KEY, String(value)); } catch (e) {}
      if (state.section === "commissions" && state.ready) renderCards();
    });
    $("#commissionPageInput").addEventListener("change", (event) => {
      const value = Number(event.target.value);
      if (Number.isFinite(value)) goCommissionPage(value);
    });
    $("#commissionPageInput").addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        event.target.blur();
      }
    });
    $("#commissionBackTopBtn").addEventListener("click", () => {
      const content = $("#content");
      if (content.scrollTo) content.scrollTo({ top: 0, behavior: "smooth" }); else content.scrollTop = 0;
    });
    $("#content").addEventListener("scroll", () => { updateCommissionBackTop(); updateGalleryBackTop(); }, { passive: true });
    $("#commissionUploadOpenBtn").addEventListener("click", openCommissionUpload);
    $("#commissionUploadPickBtn").addEventListener("click", () => $("#commissionFilesInput").click());
    $("#commissionFilesInput").addEventListener("change", (event) => {
      const files = Array.from(event.target.files || []);
      event.target.value = "";
      if (files.length) addCommissionDrafts(files);
    });
    $("#commissionBulkApplyBtn").addEventListener("click", applyCommissionBulkTags);
    $("#commissionUploadCancelBtn").addEventListener("click", closeCommissionUpload);
    $("#commissionUploadSaveBtn").addEventListener("click", saveCommissionDrafts);
    $("#commissionUploadLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeCommissionUpload(); });
    $("#commissionDraftList").addEventListener("input", (event) => {
      const row = event.target.closest(".commission-draft");
      if (!row) return;
      const draft = commissionDraft[Number(row.dataset.draftIndex)];
      if (!draft) return;
      if (event.target.classList.contains("commission-draft-tags")) {
        draft.tags = parseCommissionTags(event.target.value);
        row.querySelectorAll("[data-commission-draft-tag]").forEach((button) => {
          const active = draft.tags.includes(button.dataset.commissionDraftTag);
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-pressed", String(active));
        });
      }
    });
    $("#commissionDraftList").addEventListener("click", (event) => {
      const tagButton = event.target.closest("[data-commission-draft-tag]");
      if (tagButton) {
        const row = tagButton.closest(".commission-draft");
        const input = row && row.querySelector(".commission-draft-tags");
        if (input) {
          toggleCommissionTagInInput(input, tagButton.dataset.commissionDraftTag);
          renderCommissionDrafts();
        }
        return;
      }
      const remove = event.target.closest("[data-draft-remove]");
      if (!remove) return;
      const draft = commissionDraft[Number(remove.dataset.draftRemove)];
      if (draft && draft.url) URL.revokeObjectURL(draft.url);
      commissionDraft.splice(Number(remove.dataset.draftRemove), 1);
      renderCommissionDrafts();
    });
    $("#commissionDetailLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeCommissionDetail(); });
    $("#commissionDetailCloseBtn").addEventListener("click", closeCommissionDetail);
    $("#commissionDetailSaveBtn").addEventListener("click", saveCommissionDetail);
    $("#commissionDetailDeleteBtn").addEventListener("click", requestDeleteCommissionDetail);
    $("#commissionDetailPinBtn").addEventListener("click", () => { if (commissionDetailId) toggleCommissionPin(commissionDetailId); });
    $("#commissionDetailTags").addEventListener("input", renderCommissionTagChoices);
    $("#commissionDetailTagChoices").addEventListener("click", (event) => {
      const button = event.target.closest("[data-commission-detail-tag]");
      if (!button || READ_ONLY_SHARE) return;
      const input = $("#commissionDetailTags");
      toggleCommissionTagInInput(input, button.dataset.commissionDetailTag);
      renderCommissionTagChoices();
    });
    $("#commissionUploadTagChoices").addEventListener("click", (event) => {
      const button = event.target.closest("[data-commission-upload-tag]");
      if (!button) return;
      $("#commissionBulkTags").value = button.dataset.commissionUploadTag;
      applyCommissionBulkTags();
    });
    $("#commissionReplaceBtn").addEventListener("click", () => $("#commissionReplaceInput").click());
    $("#commissionReplaceInput").addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) replaceCommissionDetailImage(file);
    });
    $("#commissionDetailWallpaperBtn").addEventListener("click", setCommissionAsWallpaper);
    $("#commissionDetailButtonBgBtn").addEventListener("click", setCommissionAsButtonArt);
    $("#sectionFilterBtn").addEventListener("click", () => {
      if (state.section === "commissions" && commissionItems.length > 0) {
        commissionFilterOpen = !commissionFilterOpen;
        renderCommissionTagFilter();
        return;
      }
      if (state.section === "gallery" && galleryItems.length > 0) {
        galleryFilterOpen = !galleryFilterOpen;
        renderGalleryTagFilter();
        return;
      }
      toast("在搜索框里输入文字，就能筛选当前页面的卡片。");
    });
    $("#commissionTagFilterPanel").addEventListener("click", (event) => {
      if (event.target.closest("[data-commission-tag-add]")) {
        commissionTagCreatorOpen = true;
        renderCommissionTagFilter();
        return;
      }
      if (event.target.closest("[data-commission-tag-cancel]")) {
        commissionTagCreatorOpen = false;
        renderCommissionTagFilter();
        return;
      }
      const chip = event.target.closest("[data-commission-tag-filter]");
      if (!chip) return;
      commissionTagFilter = chip.dataset.commissionTagFilter || "";
      commissionTagCreatorOpen = false;
      commissionSelected.clear();
      commissionBatchDeleteArmed = false;
      commissionPage = 1;
      renderCards();
      updateCommissionControls();
    });
    $("#commissionTagFilterPanel").addEventListener("submit", (event) => {
      if (event.target.id !== "commissionTagAddForm") return;
      event.preventDefault();
      const input = event.target.querySelector("#commissionTagCreatorInput");
      addCommissionCustomTag(input ? input.value : "");
    });
    $("#commissionTagFilterPanel").addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || event.target.id !== "commissionTagCreatorInput") return;
      event.preventDefault();
      event.stopPropagation();
      commissionTagCreatorOpen = false;
      renderCommissionTagFilter();
    });
    $("#commissionBatchToggleBtn").addEventListener("click", () => setCommissionBatchMode(!commissionBatchMode));
    $("#commissionBatchCancelBtn").addEventListener("click", () => setCommissionBatchMode(false));
    $("#commissionBatchSelectAllBtn").addEventListener("click", toggleAllVisibleCommissions);
    $("#commissionBatchAddTagBtn").addEventListener("click", () => applyCommissionBatchTags());
    $("#commissionBatchDeleteBtn").addEventListener("click", requestDeleteSelectedCommissions);
    $("#commissionBatchTagChoices").addEventListener("click", (event) => {
      const button = event.target.closest("[data-commission-batch-tag]");
      if (button) applyCommissionBatchTags(button.dataset.commissionBatchTag);
    });
    $("#galleryTagFilterPanel").addEventListener("click", (event) => {
      if (event.target.closest("[data-gallery-tag-add]")) {
        galleryTagCreatorOpen = true;
        renderGalleryTagFilter();
        return;
      }
      if (event.target.closest("[data-gallery-tag-cancel]")) {
        galleryTagCreatorOpen = false;
        renderGalleryTagFilter();
        return;
      }
      const chip = event.target.closest("[data-gallery-tag-filter]");
      if (!chip) return;
      galleryTagFilter = chip.dataset.galleryTagFilter || "";
      galleryTagCreatorOpen = false;
      gallerySelected.clear();
      galleryBatchDeleteArmed = false;
      galleryPage = 1;
      renderGalleryCards();
    });
    $("#galleryTagFilterPanel").addEventListener("submit", (event) => {
      if (event.target.id !== "galleryTagAddForm") return;
      event.preventDefault();
      const input = event.target.querySelector("#galleryTagCreatorInput");
      addGalleryCustomTag(input ? input.value : "");
    });
    $("#galleryTagFilterPanel").addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || event.target.id !== "galleryTagCreatorInput") return;
      event.preventDefault();
      event.stopPropagation();
      galleryTagCreatorOpen = false;
      renderGalleryTagFilter();
    });
    $("#galleryCategoryManageBtn").addEventListener("click", () => openGalleryCategoryManager($("#galleryCategoryManageBtn")));
    $("#galleryCategoryCloseBtn").addEventListener("click", closeGalleryCategoryManager);
    $("#galleryCategoryDoneBtn").addEventListener("click", closeGalleryCategoryManager);
    $("#galleryCategoryLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeGalleryCategoryManager(); });
    $("#galleryCategoryAddForm").addEventListener("submit", (event) => {
      event.preventDefault();
      addGalleryCategory($("#galleryCategoryNewInput").value);
    });
    $("#galleryCategoryNewInput").addEventListener("input", () => { if (galleryCategoryError) setGalleryCategoryError(""); });
    $("#galleryCategoryList").addEventListener("click", (event) => {
      const rename = event.target.closest("[data-gallery-category-rename]");
      if (rename) {
        galleryCategoryEditing = rename.dataset.galleryCategoryRename || "";
        galleryCategoryDeleteArmed = "";
        galleryCategoryError = "";
        renderGalleryCategoryManager();
        requestAnimationFrame(() => {
          const input = $("#galleryCategoryRenameInput");
          if (input) { input.focus({ preventScroll: true }); input.select(); }
        });
        return;
      }
      if (event.target.closest("[data-gallery-category-rename-cancel]")) {
        galleryCategoryEditing = "";
        galleryCategoryError = "";
        renderGalleryCategoryManager();
        return;
      }
      const remove = event.target.closest("[data-gallery-category-delete]");
      if (remove) requestDeleteGalleryCategory(remove.dataset.galleryCategoryDelete || "");
    });
    $("#galleryCategoryList").addEventListener("submit", (event) => {
      const form = event.target.closest("[data-gallery-category-rename-form]");
      if (!form) return;
      event.preventDefault();
      const input = form.querySelector("#galleryCategoryRenameInput");
      renameGalleryCategory(form.dataset.galleryCategoryRenameForm || "", input ? input.value : "");
    });
    $("#galleryCategoryList").addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || event.target.id !== "galleryCategoryRenameInput") return;
      event.preventDefault();
      event.stopPropagation();
      galleryCategoryEditing = "";
      galleryCategoryError = "";
      renderGalleryCategoryManager();
    });
    $("#galleryViewToggle").addEventListener("click", (event) => {
      const button = event.target.closest("[data-gallery-view]");
      if (!button) return;
      galleryView = button.dataset.galleryView === "pages" ? "pages" : "masonry";
      galleryPage = 1;
      gallerySelected.clear();
      galleryBatchDeleteArmed = false;
      try { localStorage.setItem(GALLERY_VIEW_KEY, galleryView); } catch (e) {}
      if (state.section === "gallery" && state.ready) renderCards();
    });
    $("#galleryPager").addEventListener("click", (event) => {
      const button = event.target.closest("[data-gallery-page-nav]");
      if (button) goGalleryPage(button.dataset.galleryPageNav);
    });
    $("#galleryPageSizeSelect").addEventListener("change", (event) => {
      const value = Number(event.target.value);
      if (![12, 20, 40, 60].includes(value)) return;
      galleryPageSize = value;
      galleryPage = 1;
      gallerySelected.clear();
      galleryBatchDeleteArmed = false;
      try { localStorage.setItem(GALLERY_PAGE_SIZE_KEY, String(value)); } catch (e) {}
      if (state.section === "gallery" && state.ready) renderCards();
    });
    $("#galleryPageInput").addEventListener("change", (event) => {
      const value = Number(event.target.value);
      if (Number.isFinite(value)) goGalleryPage(value);
    });
    $("#galleryPageInput").addEventListener("keydown", (event) => {
      if (event.key === "Enter") { event.preventDefault(); event.target.blur(); }
    });
    $("#galleryBackTopBtn").addEventListener("click", () => {
      const content = $("#content");
      if (content.scrollTo) content.scrollTo({ top: 0, behavior: "smooth" }); else content.scrollTop = 0;
    });
    $("#galleryUploadOpenBtn").addEventListener("click", openGalleryUpload);
    $("#galleryUploadPickBtn").addEventListener("click", () => $("#galleryFilesInput").click());
    $("#galleryFilesInput").addEventListener("change", (event) => {
      const files = Array.from(event.target.files || []);
      event.target.value = "";
      if (files.length) addGalleryDrafts(files);
    });
    $("#galleryBulkApplyBtn").addEventListener("click", applyGalleryBulkTags);
    $("#galleryUploadCategoryApplyBtn").addEventListener("click", applyGalleryUploadCategory);
    $("#galleryUploadCancelBtn").addEventListener("click", closeGalleryUpload);
    $("#galleryUploadSaveBtn").addEventListener("click", saveGalleryDrafts);
    $("#galleryUploadLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeGalleryUpload(); });
    const onGalleryDraftInput = (event) => {
      const row = event.target.closest(".gallery-draft");
      if (!row) return;
      const draft = galleryDraft[Number(row.dataset.draftIndex)];
      if (!draft) return;
      if (event.target.classList.contains("gallery-draft-tags")) {
        draft.tags = parseGalleryTags(event.target.value);
        row.querySelectorAll("[data-gallery-draft-tag]").forEach((button) => {
          const active = draft.tags.includes(button.dataset.galleryDraftTag);
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-pressed", String(active));
        });
      } else if (event.target.classList.contains("gallery-draft-category")) {
        draft.category = galleryCategoryCanonical(event.target.value);
      }
    };
    $("#galleryDraftList").addEventListener("input", onGalleryDraftInput);
    $("#galleryDraftList").addEventListener("change", onGalleryDraftInput);
    $("#galleryDraftList").addEventListener("click", (event) => {
      const tagButton = event.target.closest("[data-gallery-draft-tag]");
      if (tagButton) {
        const row = tagButton.closest(".gallery-draft");
        const input = row && row.querySelector(".gallery-draft-tags");
        if (input) { toggleGalleryTagInInput(input, tagButton.dataset.galleryDraftTag); renderGalleryDrafts(); }
        return;
      }
      const remove = event.target.closest("[data-gallery-draft-remove]");
      if (!remove) return;
      const draft = galleryDraft[Number(remove.dataset.galleryDraftRemove)];
      if (draft && draft.url) URL.revokeObjectURL(draft.url);
      galleryDraft.splice(Number(remove.dataset.galleryDraftRemove), 1);
      renderGalleryDrafts();
    });
    $("#galleryUploadTagChoices").addEventListener("click", (event) => {
      const button = event.target.closest("[data-gallery-upload-tag]");
      if (!button) return;
      $("#galleryBulkTags").value = button.dataset.galleryUploadTag;
      applyGalleryBulkTags();
    });
    $("#galleryDetailLayer").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeGalleryDetail(); });
    $("#galleryDetailCloseBtn").addEventListener("click", closeGalleryDetail);
    $("#galleryDetailSaveBtn").addEventListener("click", saveGalleryDetail);
    $("#galleryDetailDeleteBtn").addEventListener("click", requestDeleteGalleryDetail);
    $("#galleryDetailPinBtn").addEventListener("click", () => { if (galleryDetailId) toggleGalleryPin(galleryDetailId); });
    $("#galleryDetailTags").addEventListener("input", renderGalleryTagChoices);
    $("#galleryDetailTagChoices").addEventListener("click", (event) => {
      const button = event.target.closest("[data-gallery-detail-tag]");
      if (!button || READ_ONLY_SHARE) return;
      const input = $("#galleryDetailTags");
      toggleGalleryTagInInput(input, button.dataset.galleryDetailTag);
      renderGalleryTagChoices();
    });
    $("#galleryReplaceBtn").addEventListener("click", () => $("#galleryReplaceInput").click());
    $("#galleryReplaceInput").addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) replaceGalleryDetailImage(file);
    });
    $("#galleryBatchToggleBtn").addEventListener("click", () => setGalleryBatchMode(!galleryBatchMode));
    $("#galleryBatchCancelBtn").addEventListener("click", () => setGalleryBatchMode(false));
    $("#galleryBatchSelectAllBtn").addEventListener("click", toggleAllVisibleGallery);
    $("#galleryBatchAddTagBtn").addEventListener("click", () => applyGalleryBatchTags());
    $("#galleryBatchDeleteBtn").addEventListener("click", requestDeleteSelectedGallery);
    $("#galleryBatchCategoryApplyBtn").addEventListener("click", applyGalleryBatchCategory);
    $("#galleryBatchTagChoices").addEventListener("click", (event) => {
      const button = event.target.closest("[data-gallery-batch-tag]");
      if (button) applyGalleryBatchTags(button.dataset.galleryBatchTag);
    });
    $("#sectionCards").addEventListener("change", (event) => {
      const checkbox = event.target.closest("[data-commission-select]");
      if (checkbox) toggleCommissionSelection(checkbox.dataset.commissionSelect);
      const galleryCheckbox = event.target.closest("[data-gallery-select]");
      if (galleryCheckbox) toggleGallerySelection(galleryCheckbox.dataset.gallerySelect);
    });
    $("#sectionHelp").addEventListener("click", () => {
      const mode = $("#sectionHelp").dataset.settingsMode;
      if (mode === "oc" || mode === "commission") openSettings(mode);
    });
    $("#sectionCards").addEventListener("click", (event) => {
      const commissionPin = event.target.closest("[data-commission-pin]");
      if (commissionPin) { toggleCommissionPin(commissionPin.dataset.commissionPin); return; }
      const galleryPin = event.target.closest("[data-gallery-pin]");
      if (galleryPin) { toggleGalleryPin(galleryPin.dataset.galleryPin); return; }
      const createOc = event.target.closest("[data-oc-create]");
      if (createOc) { openOcEditor(null); return; }
      const ocCard = event.target.closest("[data-oc-open]");
      if (ocCard) { openOcDetail(ocCard.dataset.ocOpen); return; }
      const commission = event.target.closest("[data-commission-open]");
      if (commission) {
        if (state.section === "commissions" && commissionBatchMode) toggleCommissionSelection(commission.dataset.commissionOpen);
        else openCommissionDetail(commission.dataset.commissionOpen);
        return;
      }
      const gallery = event.target.closest("[data-gallery-open]");
      if (gallery) {
        if (state.section === "gallery" && galleryBatchMode) toggleGallerySelection(gallery.dataset.galleryOpen);
        else openGalleryDetail(gallery.dataset.galleryOpen);
        return;
      }
      const novel = event.target.closest("[data-novel-open]");
      if (novel) { openNovelStudio(novel.dataset.novelOpen); return; }
      const placeholder = event.target.closest("[data-placeholder]");
      if (placeholder) {
        toast(`「${placeholder.dataset.placeholder}」还是占位内容，可以点左上角的铅笔按钮编辑，或在 content.js 里换成自己的链接。`);
      }
    });

    $("#navBack").addEventListener("click", goBack);
    $("#navMenu").addEventListener("click", toggleMainMenu);
    $("#navHome").addEventListener("click", goHome);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!$("#clockLayer").classList.contains("hidden")) closeClockPicker();
        else if (!$("#galleryCategoryLayer").classList.contains("hidden")) closeGalleryCategoryManager();
        else if (!$("#cropLayer").classList.contains("hidden")) closeCropLayer();
        else if (ocArtPlacement) cancelOcArtPlacement();
        else if (!$("#quickPanelLayer").classList.contains("hidden")) closeLayers();
        else if (state.menuOpen) setMainMenuState(false);
        else if (!$("#commissionPickLayer").classList.contains("hidden")) closeCommissionPicker();
        else if (!$("#novelStudioLayer").classList.contains("hidden")) closeNovelStudio();
        else if (!$("#ocEditorLayer").classList.contains("hidden")) requestCloseOcEditor();
        else if (!$("#contentEditorLayer").classList.contains("hidden")) requestCloseEditor();
        else if (!$("#commissionUploadLayer").classList.contains("hidden")) closeCommissionUpload();
        else if (!$("#commissionDetailLayer").classList.contains("hidden")) closeCommissionDetail();
        else if (!$("#galleryUploadLayer").classList.contains("hidden")) closeGalleryUpload();
        else if (!$("#galleryDetailLayer").classList.contains("hidden")) closeGalleryDetail();
        else if (!$("#musicLayer").classList.contains("hidden")) closeMusicPlayer();
        else if (layerIsOpen()) closeLayers();
        else if (state.menuOpen) setMainMenuState(false);
        else if (state.section) goHome();
      }
    });
  }

  async function init() {
    renderStatic();
    bindEvents();
    initClockPicker();
    initSfx();
    initTouchFeedback();
    setMainMenuState(false);
    updateClock();
    setInterval(updateClock, 1000);
    fitPhone();
    requestAnimationFrame(fitPhone);
    setTimeout(fitPhone, 180);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", fitPhone);
    window.addEventListener("resize", () => {
      fitPhone();
      refreshOcDetailArtLayout();
      layoutOcDetailPanels();
    });
    if (window.__SITE_SHARE_MEDIA_READY__ && typeof window.__SITE_SHARE_MEDIA_READY__.then === "function") {
      try { await window.__SITE_SHARE_MEDIA_READY__; } catch (e) {}
    }
    await restoreCustomWallpaper();
    await restoreCommissionItems();
    await restoreGalleryItems();
    await restoreMusic();
    await restoreOcProfiles();
    updateOcSharedBackgroundControls();
    await restoreNovelProfiles();
    await restoreNovelAssets();
    await restoreThemeAssets();
    applyGachaTheme();
    applySettings();
    drawCommissionArt();
    updateCommissionControls();
    updateGalleryControls();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
