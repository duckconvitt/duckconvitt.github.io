(function () {
  "use strict";

  // OWASP Fail-Closed Anti-Framing Guard
  let isFrameSafe = false;
  try {
    isFrameSafe = window.self === window.top;
  } catch (_) {
    isFrameSafe = false;
  }
  if (!isFrameSafe) {
    return;
  }
  document.documentElement.classList.add("frame-safe");

  // Paste YouTube / TikTok embed URL or .mp4 path for each platform when ready:
  const VIDEO_SOURCES = {
    ios: "videos/duckchess_ios_install_guide_9x16.mp4",
    pc: "videos/duckchess_pc_install_guide_16x9.mp4",
    android: "videos/duckchess_android_install_guide_9x16.mp4"
  };

  const LANG_STORAGE_KEY = "dc_portal_lang_v2";
  const I18N = {
    vi: {
      back_home: "← Trang chủ",
      page_title: "Video hướng dẫn cài đặt duckchess",
      page_sub: "Chọn nền tảng bạn đang sử dụng để xem video hướng dẫn chi tiết từng bước.",
      filter_all: "Tất cả (3)",
      ios_title: "1. Hướng dẫn cài đặt trên iPhone / iPad (iOS)",
      ios_desc: "Cài Userscripts trên Safari để dùng duckchess trực tiếp trên Chess.com & Lichess.",
      ios_badge: "Safari iOS",
      ios_note: "Yêu cầu: Mở link bằng trình duyệt Safari",
      ios_cta: "Mở trang cài iOS →",
      pc_title: "2. Hướng dẫn cài đặt trên Windows / PC & Mac",
      pc_desc: "Cài Extension Chrome / Edge / Cốc Cốc / Firefox hoặc tải bản phần mềm Windows.",
      pc_badge: "PC / Mac",
      pc_note: "Hỗ trợ: Chrome, Edge, Cốc Cốc, Firefox & Windows App",
      pc_cta: "Mở trang cài PC →",
      android_title: "3. Hướng dẫn cài đặt trên Android (APK & Trình duyệt)",
      android_desc: "Cài file duckchess.apk độc lập hoặc dùng Extension trên trình duyệt điện thoại.",
      android_badge: "Android",
      android_note: "Hỗ trợ: Android APK & Extension (Edge / Firefox)",
      android_cta: "Tải Android APK →",
      placeholder_title: "Video hướng dẫn iOS sắp được cập nhật",
      placeholder_sub: "Video thao tác trực tiếp trên Safari iPhone sẽ hiển thị tại đây.",
      placeholder_title_pc: "Video hướng dẫn Windows / PC sắp được cập nhật",
      placeholder_sub_pc: "Video hướng dẫn tải và bật tiện ích trên trình duyệt máy tính.",
      placeholder_title_android: "Video hướng dẫn Android sắp được cập nhật",
      placeholder_sub_android: "Video hướng dẫn cài đặt APK và sử dụng trên điện thoại Android."
    },
    en: {
      back_home: "← Home",
      page_title: "duckchess Installation Video Guides",
      page_sub: "Pick your platform below to watch the step-by-step installation walkthrough.",
      filter_all: "All (3)",
      ios_title: "1. Install on iPhone / iPad (iOS Safari)",
      ios_desc: "Set up Userscripts in Safari to run duckchess directly on Chess.com & Lichess.",
      ios_badge: "Safari iOS",
      ios_note: "Note: Open links in Safari browser",
      ios_cta: "Open iOS Install →",
      pc_title: "2. Install on Windows / PC & Mac",
      pc_desc: "Install on Chrome / Edge / Firefox or download the standalone Windows app.",
      pc_badge: "PC / Mac",
      pc_note: "Supports: Chrome, Edge, Brave, Firefox & Windows App",
      pc_cta: "Open PC Install →",
      android_title: "3. Install on Android (APK & Browser)",
      android_desc: "Install the standalone duckchess.apk app or mobile browser extension.",
      android_badge: "Android",
      android_note: "Supports: Android APK & Extension (Edge / Firefox)",
      android_cta: "Download Android APK →",
      placeholder_title: "iOS walkthrough video coming soon",
      placeholder_sub: "Step-by-step Safari setup video will appear right here.",
      placeholder_title_pc: "Windows / PC walkthrough video coming soon",
      placeholder_sub_pc: "Step-by-step desktop installation video will appear right here.",
      placeholder_title_android: "Android walkthrough video coming soon",
      placeholder_sub_android: "Step-by-step Android APK & extension setup video will appear right here."
    }
  };

  function toEmbedUrl(raw) {
    const s = String(raw || "").trim();
    if (!s) return null;
    if (/\.mp4($|\?)/i.test(s) || /^videos\//i.test(s)) {
      return { type: "video", src: s };
    }
    const ytMatch = /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/.exec(s);
    if (ytMatch) {
      return { type: "iframe", src: "https://www.youtube-nocookie.com/embed/" + ytMatch[1] };
    }
    if (/^https:\/\//i.test(s)) {
      return { type: "iframe", src: s };
    }
    return null;
  }

  function hydrateVideoSlots() {
    Object.keys(VIDEO_SOURCES).forEach(function (plat) {
      const parsed = toEmbedUrl(VIDEO_SOURCES[plat]);
      if (!parsed) return;
      const slot = document.querySelector('[data-video-slot="' + plat + '"]');
      if (!slot) return;
      while (slot.firstChild) slot.removeChild(slot.firstChild);
      if (parsed.type === "video") {
        const vid = document.createElement("video");
        vid.controls = true;
        vid.playsInline = true;
        vid.preload = "metadata";
        vid.src = parsed.src;
        slot.appendChild(vid);
      } else {
        const iframe = document.createElement("iframe");
        iframe.src = parsed.src;
        iframe.loading = "lazy";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        slot.appendChild(iframe);
      }
    });
  }

  const langBtns = document.querySelectorAll("[data-set-lang]");
  const i18nNodes = document.querySelectorAll("[data-i18n]");

  function applyLanguage(lang) {
    const next = lang === "en" ? "en" : "vi";
    const dict = I18N[next];
    document.documentElement.lang = next;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch (_) {}
    langBtns.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-set-lang") === next);
    });
    i18nNodes.forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) el.textContent = dict[key];
    });
  }

  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      applyLanguage(b.getAttribute("data-set-lang"));
    });
  });

  let savedLang = "vi";
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "en" || stored === "vi") savedLang = stored;
  } catch (_) {}
  applyLanguage(savedLang);

  const filterBtns = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".guide-card");

  function detectPlatform() {
    const hash = (window.location.hash || "").replace("#", "").toLowerCase();
    if (hash === "ios" || hash === "pc" || hash === "android") return hash;
    const ua = navigator.userAgent || "";
    const chPlat =
      navigator.userAgentData && typeof navigator.userAgentData.platform === "string"
        ? navigator.userAgentData.platform
        : "";
    if (/Android/i.test(ua) || /^Android$/i.test(chPlat)) return "android";
    if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1)) {
      return "ios";
    }
    return "pc";
  }

  function activatePlatform(target) {
    const plat = target === "ios" || target === "android" ? target : "pc";
    filterBtns.forEach(function (b) {
      const active = b.getAttribute("data-filter") === plat;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    cards.forEach(function (card) {
      const match = card.getAttribute("data-platform") === plat;
      card.classList.toggle("is-active", match);
      card.hidden = !match;
      if (!match) {
        const vid = card.querySelector("video");
        if (vid && !vid.paused) vid.pause();
      }
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activatePlatform(btn.getAttribute("data-filter") || "pc");
    });
  });

  hydrateVideoSlots();
  activatePlatform(detectPlatform());
})();
