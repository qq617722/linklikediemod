(() => {
  "use strict";

  document.documentElement.classList.add("share-guest");
  const seed = window.__SITE_SHARE_SEED__ || null;
  const VERSION_KEY = "personal-site-guest-snapshot-v1";
  const LOCAL_KEYS = [
    "personal-site-home-v1", "personal-site-ocs-v1", "personal-site-commissions-v1",
    "personal-site-commission-view-v1", "personal-site-music-v1", "personal-site-music-state-v1",
  ];
  const status = { ok: true, loaded: false, seeded: false, assetCount: 0, totalAssets: seed && Array.isArray(seed.assets) ? seed.assets.length : 0, error: "" };
  window.__SITE_SHARE_BOOTSTRAP__ = status;

  function openDb() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("personal-site-media-v1", 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains("files")) request.result.createObjectStore("files");
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function transactionDone(tx) {
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }

  async function seedGuest() {
    if (!seed) return;
    let alreadySeeded = false;
    try { alreadySeeded = localStorage.getItem(VERSION_KEY) === seed.version; } catch (e) {}
    if (alreadySeeded) { status.seeded = false; return; }
    status.seeded = true;
    for (const key of [...LOCAL_KEYS, VERSION_KEY]) {
      try { localStorage.removeItem(key); } catch (e) {}
    }
    for (const [key, value] of Object.entries(seed.localData || {})) {
      if (LOCAL_KEYS.includes(key) && typeof value === "string") localStorage.setItem(key, value);
    }
    const db = await openDb();
    try {
      const clearTx = db.transaction("files", "readwrite");
      clearTx.objectStore("files").clear();
      await transactionDone(clearTx);
      for (const asset of seed.assets || []) {
        const response = await fetch(asset.path, { cache: "no-store" });
        if (!response.ok) throw Error(`snapshot asset HTTP ${response.status}`);
        const buffer = await response.arrayBuffer();
        const blob = new Blob([buffer], { type: asset.type || "application/octet-stream" });
        const record = Object.assign({}, asset.meta || {}, { blob, name: asset.name || asset.key, type: asset.type || "application/octet-stream" });
        const tx = db.transaction("files", "readwrite");
        tx.objectStore("files").put(record, asset.key);
        await transactionDone(tx);
        status.assetCount += 1;
      }
    } finally {
      db.close();
    }
    localStorage.setItem(VERSION_KEY, seed.version);
  }

  seedGuest().catch((error) => {
    status.ok = false;
    status.error = String(error && error.message ? error.message : error);
    console.error("GUEST_SEED_FAILED", error);
  }).finally(() => {
    const script = document.createElement("script");
    script.src = "app.js";
    script.onload = () => { status.loaded = true; };
    script.onerror = () => { status.ok = false; status.error = "app.js failed to load"; };
    document.body.appendChild(script);
  });
})();
