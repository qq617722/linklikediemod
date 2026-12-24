(() => {
  "use strict";

  document.documentElement.classList.add("share-guest");
  const seed = window.__SITE_SHARE_SEED__ || null;
  const VERSION_KEY = "personal-site-guest-snapshot-v1";
  const LOCAL_KEYS = [
    "personal-site-home-v1", "personal-site-ocs-v1", "personal-site-commissions-v1",
    "personal-site-commission-view-v1", "personal-site-music-v1", "personal-site-music-state-v1",
  ];
  const status = { ok: true, loaded: false, seeded: false, done: false, reloading: false, assetCount: 0, totalAssets: seed && Array.isArray(seed.assets) ? seed.assets.length : 0, error: "" };
  window.__SITE_SHARE_BOOTSTRAP__ = status;
  const loader = document.createElement("div");
  loader.id = "guestLoadingScreen";
  loader.setAttribute("role", "status");
  loader.innerHTML = '<div class="guest-loading-card"><strong>正在加载 Diemod 个人站</strong><small id="guestLoadingText">正在准备页面…</small><span class="guest-loading-track"><i id="guestLoadingFill"></i></span></div>';
  document.body.appendChild(loader);
  let assetsRunning = false;
  let expectAssets = false;
  let resolveMediaReady;
  let mediaReadyResolved = false;
  window.__SITE_SHARE_MEDIA_READY__ = new Promise((resolve) => { resolveMediaReady = resolve; });

  function markMediaReady() {
    if (mediaReadyResolved) return;
    mediaReadyResolved = true;
    resolveMediaReady();
  }

  function updateLoader() {
    const text = document.getElementById("guestLoadingText");
    const fill = document.getElementById("guestLoadingFill");
    const done = status.assetCount;
    const total = status.totalAssets || 0;
    loader.classList.toggle("is-compact", status.loaded);
    if (text) {
      if (status.error) text.textContent = "加载遇到问题，请刷新页面重试";
      else if (status.reloading) text.textContent = "图片与音乐已准备好，正在刷新…";
      else if (status.loaded && assetsRunning) text.textContent = `正在补充图片与音乐 ${done} / ${total} · 完成后自动刷新`;
      else if (assetsRunning) text.textContent = `正在准备图片与音乐 ${done} / ${total}`;
      else text.textContent = "正在准备页面…";
    }
    if (fill) fill.style.width = `${total ? Math.max(4, Math.round(done / total * 100)) : 30}%`;
  }

  updateLoader();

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

  async function prepareGuest() {
    if (!seed) return null;
    let alreadySeeded = false;
    try { alreadySeeded = localStorage.getItem(VERSION_KEY) === seed.version; } catch (e) {}
    if (alreadySeeded) {
      status.seeded = false;
      status.done = true;
      markMediaReady();
      return null;
    }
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
    } catch (error) {
      db.close();
      throw error;
    }
    return db;
  }

  async function seedAssets(db) {
    try {
      const assets = seed.assets || [];
      let nextIndex = 0;
      let firstError = null;
      async function fetchAsset(asset) {
        let lastError = null;
        const timeoutMs = 60000 + Math.round((asset.size || 0) / 1024) * 20;
        for (let attempt = 0; attempt < 2; attempt++) {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), timeoutMs);
          try {
            const response = await fetch(asset.path, { cache: "no-store", signal: controller.signal });
            if (!response.ok) throw Error(`snapshot asset HTTP ${response.status}`);
            return await response.arrayBuffer();
          } catch (error) {
            lastError = error;
            await new Promise((resolve) => setTimeout(resolve, 700 * (attempt + 1)));
          } finally {
            clearTimeout(timer);
          }
        }
        throw lastError || Error("snapshot asset failed");
      }
      async function seedWorker() {
        while (!firstError) {
          const index = nextIndex++;
          if (index >= assets.length) return;
          const asset = assets[index];
          try {
            const buffer = await fetchAsset(asset);
            const blob = new Blob([buffer], { type: asset.type || "application/octet-stream" });
            const record = Object.assign({}, asset.meta || {}, { blob, name: asset.name || asset.key, type: asset.type || "application/octet-stream" });
            const tx = db.transaction("files", "readwrite");
            tx.objectStore("files").put(record, asset.key);
            await transactionDone(tx);
            status.assetCount += 1;
            updateLoader();
          } catch (error) {
            firstError = error;
            return;
          }
        }
      }
      const workers = Array.from({ length: Math.min(4, assets.length) }, () => seedWorker());
      await Promise.all(workers);
      if (firstError) throw firstError;
      localStorage.setItem(VERSION_KEY, seed.version);
      status.done = true;
    } finally {
      db.close();
    }
  }

  function loadApp() {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "app.js";
      script.onload = () => {
        status.loaded = true;
        updateLoader();
        if (!expectAssets) setTimeout(() => { loader.remove(); }, 450);
        resolve(true);
      };
      script.onerror = () => {
        status.ok = false;
        status.error = "app.js failed to load";
        updateLoader();
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }

  async function main() {
    let db = null;
    try {
      db = await prepareGuest();
    } catch (error) {
      status.ok = false;
      status.error = String(error && error.message ? error.message : error);
      console.error("GUEST_SEED_FAILED", error);
      updateLoader();
      markMediaReady();
      loadApp();
      return;
    }
    if (!db) {
      markMediaReady();
      loadApp();
      return;
    }
    expectAssets = true;
    const loaded = await loadApp();
    if (!loaded) return;
    assetsRunning = true;
    updateLoader();
    seedAssets(db).then(() => {
      assetsRunning = false;
      updateLoader();
      markMediaReady();
      setTimeout(() => { loader.remove(); }, 500);
    }).catch((error) => {
      assetsRunning = false;
      status.ok = false;
      status.error = String(error && error.message ? error.message : error);
      console.error("GUEST_SEED_FAILED", error);
      updateLoader();
      markMediaReady();
    });
  }

  main();
})();
