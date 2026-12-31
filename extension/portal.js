(function () {
  "use strict";

  // OWASP Fail-Closed Anti-Framing Guard (blocks <iframe sandbox> without allow-scripts too)
  let isFrameSafe = false;
  try {
    isFrameSafe = window.self === window.top;
  } catch (_) {
    isFrameSafe = false;
  }
  if (!isFrameSafe) {
    return;
  }

  const LANG_STORAGE_KEY = "dc_portal_lang";
  const I18N = {
    vi: {
      meta_desc: "Cài đặt duckchess extension cho iOS, PC / Mac và Android.",
      back_home: "← Trang chủ",
      steps_heading: "Các bước cài đặt",
      copy_page_link: "📋 Sao chép link trang",
      copy_page_link_done: "✓ Đã chép link trang",
      ios_alert_title: "⚠️ BẮT BUỘC NẾU ĐANG MỞ TRONG TIKTOK",
      ios_alert_body:
        "Bấm nút <b>⋯</b> góc trên bên phải → chọn <b>Mở trong trình duyệt (Safari)</b> rồi mới bấm cài đặt bên dưới!",
      ios_step1_text: "<b>Tải Userscripts trên App Store</b>",
      ios_step1_btn: '🍏 Mở App Store tải "Userscripts"',
      ios_step2_text:
        "Mở app <b>Userscripts</b> 1 lần → Vào <b>Cài đặt</b> → <b>Ứng dụng</b> → <b>Safari</b> → <b>Phần mở rộng</b> → <b>Userscripts</b> → Bật lên & chọn <b>Tất cả trang web: Cho phép</b>.",
      ios_step3_text:
        "Bấm nút dưới (Safari sẽ mở trang mã code) → chạm nút <b>≡</b> (hoặc <b>AA</b> / <b>🧩</b>) góc trái thanh địa chỉ dưới đáy → chọn <b>Userscripts</b> → bấm <b>Tap to install</b> → <b>Install</b>:",
      ios_step3_btn: "⚡ Mở cài đặt duckchess.user.js",
      pc_step1_title: "<b>Cách 1 — Cài Extension</b>",
      pc_edge_btn: "🌐 Microsoft Edge Add-ons Store (Edge / Chrome / Cốc Cốc)",
      pc_firefox_btn: "🦊 Firefox Add-ons Store (Firefox PC / Mac)",
      pc_step2_text:
        "<b>Cách 2 — Cài trực tiếp gói Extension độc lập (Không cần Tampermonkey):</b><br/>1. Tải file gói tiện ích bên dưới về máy và <b>Giải nén (Extract)</b> ra một thư mục.<br/>2. Mở thanh địa chỉ gõ <code>chrome://extensions</code> (hoặc <code>edge://extensions</code> / <code>coccoc://extensions</code>) → Gạt bật <b>Chế độ nhà phát triển (Developer mode)</b> góc trên bên phải.<br/>3. Bấm <b>Tải tiện ích đã giải nén (Load unpacked)</b> → chọn thư mục vừa giải nén là xong!",
      pc_zip_btn: "📦 Tải gói duckchess-extension.zip",
      android_alert_title: "⚠️ ĐANG MỞ TRONG TIKTOK?",
      android_alert_body:
        "Bấm nút <b>⋯</b> góc trên bên phải → chọn <b>Mở trong trình duyệt</b> trước khi cài đặt!",
      android_step1_title: "<b>Cách 1 — Cài Extension (Trình duyệt Firefox / Edge)</b>",
      android_firefox_btn: "🦊 Firefox Add-ons Store",
      android_edge_btn: "🌐 Microsoft Edge Add-ons Store",
      android_zip_link: "📦 Tải gói duckchess-extension.zip (Lemur / Edge Canary)",
      android_step2_title: "<b>Cách 2 — Cài App Android độc lập (.apk)</b>",
      android_apk_btn: "🤖 Tải ứng dụng duckchess.apk",
      sha_summary: "🛡️ Kiểm chứng toàn vẹn SHA-256 (v2.8.0)",
      copy_hash: "Sao chép",
      copy_hash_done: "✓ Đã chép",
      privacy_link: "Privacy Policy"
    },
    en: {
      meta_desc: "Install duckchess extension for iOS, PC / Mac, and Android.",
      back_home: "← Home",
      steps_heading: "Installation Steps",
      copy_page_link: "📋 Copy page link",
      copy_page_link_done: "✓ Link copied",
      ios_alert_title: "⚠️ Viewing from TikTok / YouTube / Instagram?",
      ios_alert_body:
        "Tap <b>⋯</b> (or Share) → <b>Open in Browser (Safari)</b>. Extension cannot install inside in-app browsers.",
      ios_step1_text: "Download free <b>Userscripts</b> app on the App Store",
      ios_step1_btn: "🍏 Open App Store — Userscripts",
      ios_step2_text:
        "Open <b>Settings → Apps → Safari → Extensions → Userscripts</b> → Turn <b>ON</b> and set <b>All Websites: Allow</b>.",
      ios_step3_text:
        "Tap <b>Install duckchess (.user.js)</b> below → When code opens in Safari, tap <b>≡</b> (or <code>AA</code> / <b>🧩</b>) on the <b>left of the address bar</b> → <b>Userscripts</b> → <b>Tap to install → Install</b>. Done!",
      ios_step3_btn: "⚡ Install duckchess (.user.js)",
      pc_step1_title: "<b>Method 1 — 1-Click Store Install</b>",
      pc_edge_btn: "🌐 Microsoft Edge Add-ons (Edge / Chrome / Brave)",
      pc_firefox_btn: "🦊 Firefox Add-ons (Firefox PC / Mac)",
      pc_step2_text:
        "<b>Method 2 — Direct Install (Chrome / Edge / Brave / Opera — Independent ZIP):</b><br/>1. Download <code>duckchess-extension.zip</code> and <b>Extract (Unzip)</b> the folder.<br/>2. Open <code>chrome://extensions</code> (or <code>edge://extensions</code>) and turn ON <b>Developer mode</b> (top-right).<br/>3. Click <b>Load unpacked</b> and select the extracted <code>duckchess-extension</code> folder → Open Chess.com or Lichess!",
      pc_zip_btn: "📦 Download duckchess-extension.zip",
      android_alert_title: "⚠️ Viewing from TikTok / YouTube / Instagram?",
      android_alert_body:
        "Tap <b>⋯</b> (or Share) → <b>Open in Browser</b>. Extension cannot install inside in-app browsers.",
      android_step1_title:
        "<b>Method 1 — Browser Extension (Microsoft Edge Canary / Lemur Browser / Firefox Nightly)</b>",
      android_firefox_btn: "🦊 Firefox Add-ons (Firefox / Nightly)",
      android_edge_btn: "🌐 Microsoft Edge Add-ons (Edge Canary / Lemur)",
      android_zip_link: "📦 Or download duckchess-extension.zip (Load unpacked)",
      android_step2_title: "<b>Method 2 — Standalone Android App (.apk)</b>",
      android_apk_btn: "🤖 Download duckchess.apk",
      sha_summary: "🛡️ SHA-256 Integrity Checksums (v2.8.0)",
      copy_hash: "Copy",
      copy_hash_done: "✓ Copied",
      privacy_link: "Privacy Policy"
    }
  };

  const TAB_ORDER = ["ios", "pc", "android"];
  const tabsWrap = document.getElementById("platform-tabs");
  const stage = document.getElementById("panels-stage");
  const btns = document.querySelectorAll(".tab-btn");
  const langToggleWrap = document.getElementById("lang-toggle-btn");
  const langBtns = document.querySelectorAll("[data-set-lang]");
  const i18nNodes = document.querySelectorAll("[data-i18n]");
  const metaDescEl = document.querySelector('meta[name="description"]');
  const panels = {
    ios: document.getElementById("panel-ios"),
    pc: document.getElementById("panel-pc"),
    android: document.getElementById("panel-android")
  };

  let currentLang = "en";
  let activeKey = "";
  let heightTimer = null;

  function renderRichText(el, raw) {
    if (raw.indexOf("<") === -1) {
      el.textContent = raw;
      return;
    }
    const frag = document.createDocumentFragment();
    const parts = raw.split(/(<b>[\s\S]*?<\/b>|<code>[\s\S]*?<\/code>|<br\s*\/?>)/g);
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part) continue;
      if (/^<br\s*\/?>$/i.test(part)) {
        frag.appendChild(document.createElement("br"));
      } else if (part.indexOf("<b>") === 0 && part.slice(-4) === "</b>") {
        const b = document.createElement("b");
        b.textContent = part.slice(3, -4);
        frag.appendChild(b);
      } else if (part.indexOf("<code>") === 0 && part.slice(-7) === "</code>") {
        const c = document.createElement("code");
        c.textContent = part.slice(6, -7);
        frag.appendChild(c);
      } else {
        frag.appendChild(document.createTextNode(part));
      }
    }
    el.textContent = "";
    el.appendChild(frag);
  }

  function detectInitialLanguage() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      const qLang = (params.get("lang") || "").trim().toLowerCase();
      if (qLang === "vi" || qLang === "en") {
        return qLang;
      }
    } catch (_) {}

    try {
      const saved = (localStorage.getItem(LANG_STORAGE_KEY) || "").trim().toLowerCase();
      if (saved === "vi" || saved === "en") {
        return saved;
      }
    } catch (_) {}

    const navLang = String(
      (navigator.languages && navigator.languages[0]) || navigator.language || ""
    )
      .trim()
      .toLowerCase();
    return navLang.indexOf("vi") === 0 ? "vi" : "en";
  }

  function applyLanguage(nextLang, persist) {
    if (nextLang !== "vi" && nextLang !== "en") return;
    currentLang = nextLang;
    const dict = I18N[nextLang];

    document.documentElement.lang = nextLang;
    if (metaDescEl && dict.meta_desc) {
      metaDescEl.setAttribute("content", dict.meta_desc);
    }

    if (langToggleWrap) {
      langToggleWrap.setAttribute("data-active-lang", nextLang);
    }
    langBtns.forEach(function (btn) {
      const isMatch = btn.getAttribute("data-set-lang") === nextLang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    i18nNodes.forEach(function (el) {
      const key = el.getAttribute("data-toast-key") || el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        renderRichText(el, dict[key]);
      }
    });

    clearTimeout(heightTimer);
    if (stage) {
      stage.style.height = "";
    }

    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch (_) {}
    }
  }

  function detectUserPlatformTab() {
    // 1. Strict allowlisted URL hash / query override (e.g. ?os=android or #pc)
    try {
      const hashKey = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
      if (TAB_ORDER.indexOf(hashKey) !== -1) return hashKey;
      const params = new URLSearchParams(window.location.search || "");
      const qKey = (params.get("os") || params.get("tab") || "").trim().toLowerCase();
      if (TAB_ORDER.indexOf(qKey) !== -1) return qKey;
    } catch (_) {}

    const ua = navigator.userAgent || "";
    const platform = navigator.platform || "";
    const touchPoints = Number(navigator.maxTouchPoints || 0);

    // 2. Modern User-Agent Client Hints (`navigator.userAgentData.platform`)
    const uaDataPlatform =
      navigator.userAgentData && typeof navigator.userAgentData.platform === "string"
        ? navigator.userAgentData.platform.toLowerCase()
        : "";
    if (uaDataPlatform) {
      if (uaDataPlatform.indexOf("android") !== -1) return "android";
      if (uaDataPlatform.indexOf("ios") !== -1 || uaDataPlatform.indexOf("ipad") !== -1) return "ios";
      if (
        uaDataPlatform.indexOf("mac") !== -1 &&
        touchPoints > 1
      ) {
        return "ios";
      }
      if (
        uaDataPlatform.indexOf("win") !== -1 ||
        uaDataPlatform.indexOf("mac") !== -1 ||
        uaDataPlatform.indexOf("chrome os") !== -1 ||
        (uaDataPlatform.indexOf("linux") !== -1 && !navigator.userAgentData.mobile)
      ) {
        return "pc";
      }
    }

    // 3. Classic UA + iPadOS Desktop-Mode + Android Desktop-Mode Touch Heuristics
    if (/android/i.test(ua)) {
      return "android";
    }
    if (
      /iPad|iPhone|iPod/i.test(ua) ||
      ((/MacIntel|Macintosh/i.test(platform) || /Macintosh/i.test(ua)) && touchPoints > 1)
    ) {
      return "ios";
    }
    if (/Linux/i.test(platform) && touchPoints > 1 && /Mobile|wv/i.test(ua)) {
      return "android";
    }
    return "pc";
  }

  function activate(nextKey, instant) {
    if (TAB_ORDER.indexOf(nextKey) === -1) return;
    if (nextKey === activeKey && !instant) return;

    const prevIdx = TAB_ORDER.indexOf(activeKey);
    const nextIdx = TAB_ORDER.indexOf(nextKey);
    const dirClass = !instant && prevIdx !== -1 ? (nextIdx > prevIdx ? "anim-right" : "anim-left") : "";

    let startHeight = 0;
    if (!instant && stage) {
      startHeight = stage.offsetHeight;
    }

    activeKey = nextKey;
    if (tabsWrap) {
      tabsWrap.setAttribute("data-active-idx", String(nextIdx));
    }

    btns.forEach(function (b) {
      const isMatch = b.getAttribute("data-tab") === nextKey;
      b.classList.toggle("active", isMatch);
      b.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    TAB_ORDER.forEach(function (k) {
      const panelEl = panels[k];
      if (!panelEl) return;
      const isMatch = k === nextKey;
      panelEl.classList.remove("anim-right", "anim-left");
      panelEl.classList.toggle("active", isMatch);
      if (isMatch && dirClass) {
        void panelEl.offsetWidth;
        panelEl.classList.add(dirClass);
      }
    });

    if (!instant && stage && startHeight > 0) {
      stage.style.height = "auto";
      const endHeight = stage.offsetHeight;
      if (Math.abs(startHeight - endHeight) > 2) {
        stage.style.height = startHeight + "px";
        void stage.offsetHeight;
        stage.style.height = endHeight + "px";
        clearTimeout(heightTimer);
        heightTimer = setTimeout(function () {
          stage.style.height = "";
        }, 320);
      } else {
        stage.style.height = "";
      }
    }
  }

  function copyTextToClipboard(text, onDone) {
    if (!text) return;
    function fallbackCopy() {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        ta.style.pointerEvents = "none";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok && typeof onDone === "function") onDone();
      } catch (_) {}
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          if (typeof onDone === "function") onDone();
        })
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function flashButtonToast(btn, toastKey, baseKey) {
    btn.setAttribute("data-toast-key", toastKey);
    btn.textContent = I18N[currentLang][toastKey];
    if (btn._toastTimer) {
      clearTimeout(btn._toastTimer);
    }
    btn._toastTimer = setTimeout(function () {
      btn.removeAttribute("data-toast-key");
      btn.textContent = I18N[currentLang][baseKey];
      btn._toastTimer = null;
    }, 1800);
  }

  // Apply detected language & OS tab synchronously BEFORE revealing body (zero layout jump / flash)
  applyLanguage(detectInitialLanguage(), false);
  if (btns.length > 0) {
    activate(detectUserPlatformTab(), true);
  }

  document.documentElement.classList.add("frame-safe");

  if (tabsWrap) {
    requestAnimationFrame(function () {
      tabsWrap.classList.add("is-ready");
    });
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      const targetLang = btn.getAttribute("data-set-lang");
      applyLanguage(targetLang, true);
    });
  });

  if (langToggleWrap) {
    langToggleWrap.addEventListener("click", function () {
      applyLanguage(currentLang === "vi" ? "en" : "vi", true);
    });
  }

  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      activate(b.getAttribute("data-tab"), false);
    });
  });

  document.querySelectorAll("[data-copy-page-link]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyTextToClipboard(window.location.href, function () {
        flashButtonToast(btn, "copy_page_link_done", "copy_page_link");
      });
    });
  });

  document.querySelectorAll(".copy-hash-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-hash-target");
      const codeEl = targetId ? document.getElementById(targetId) : null;
      const hashText = codeEl ? (codeEl.textContent || "").trim() : "";
      copyTextToClipboard(hashText, function () {
        flashButtonToast(btn, "copy_hash_done", "copy_hash");
      });
    });
  });
})();
