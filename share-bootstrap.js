(() => {
  "use strict";

  document.documentElement.classList.add("share-guest");
  const seed = window.__SITE_SHARE_SEED__ || null;
  const VERSION_KEY = "personal-site-guest-snapshot-v1";
  const LOCAL_KEYS = [
    "personal-site-home-v1", "personal-site-ocs-v1", "personal-site-commissions-v1",
    "personal-site-commission-view-v1", "personal-site-commission-tags-v1", "personal-site-gallery-v1", "personal-site-gallery-tags-v1", "personal-site-gallery-view-v1", "personal-site-gallery-categories-v1", "personal-site-music-v1", "personal-site-music-state-v1", "personal-site-novels-v1",
  ];
  const status = { ok: true, loaded: false, seeded: false, done: true, assetCount: 0, totalAssets: seed && Array.isArray(seed.assets) ? seed.assets.length : 0, error: "" };
  window.__SITE_SHARE_BOOTSTRAP__ = status;
  // Guest pages use the exported files directly as normal static URLs. Nothing large is
  // copied into IndexedDB, so refreshing is cheap and images/music load on demand.
  const media = {};
  for (const asset of seed && Array.isArray(seed.assets) ? seed.assets : []) {
    if (!asset || typeof asset.key !== "string" || typeof asset.path !== "string") continue;
    const meta = asset.meta || {};
    media[asset.key] = {
      url: asset.path + (seed.version ? "?v=" + encodeURIComponent(seed.version) : ""),
      name: asset.name || asset.key,
      type: asset.type || "application/octet-stream",
      kind: meta.kind || (String(asset.type || "").startsWith("video/") ? "video" : "image"),
    };
  }
  window.__SITE_SHARE_MEDIA__ = media;

  if (seed) {
    let sameVersion = false;
    try { sameVersion = localStorage.getItem(VERSION_KEY) === seed.version; } catch (e) {}
    if (!sameVersion) {
      status.seeded = true;
      for (const key of [...LOCAL_KEYS, VERSION_KEY]) {
        try { localStorage.removeItem(key); } catch (e) {}
      }
      for (const [key, value] of Object.entries(seed.localData || {})) {
        if (LOCAL_KEYS.includes(key) && typeof value === "string") {
          try { localStorage.setItem(key, value); } catch (e) {}
        }
      }
      try { localStorage.setItem(VERSION_KEY, seed.version); } catch (e) {}
    }
  }

  const script = document.createElement("script");
  const loaderVersion = new URL(document.currentScript.src).searchParams.get("v") || (seed && seed.version) || "0";
  script.src = "app.js?v=" + encodeURIComponent(loaderVersion);
  script.onload = () => { status.loaded = true; };
  script.onerror = () => { status.ok = false; status.error = "app.js failed to load"; };
  document.body.appendChild(script);
})();
