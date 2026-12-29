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

  const TAB_ORDER = ["ios", "pc", "android"];
  const tabsWrap = document.getElementById("platform-tabs");
  const stage = document.getElementById("panels-stage");
  const btns = document.querySelectorAll(".tab-btn");
  const panels = {
    ios: document.getElementById("panel-ios"),
    pc: document.getElementById("panel-pc"),
    android: document.getElementById("panel-android")
  };

  let activeKey = "";
  let heightTimer = null;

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

  // Select detected OS tab synchronously BEFORE revealing body so there is zero wrong-tab flash!
  if (btns.length > 0) {
    activate(detectUserPlatformTab(), true);
  }

  document.documentElement.classList.add("frame-safe");

  if (tabsWrap) {
    requestAnimationFrame(function () {
      tabsWrap.classList.add("is-ready");
    });
  }

  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      activate(b.getAttribute("data-tab"), false);
    });
  });

  document.querySelectorAll(".copy-hash-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-hash-target");
      const codeEl = targetId ? document.getElementById(targetId) : null;
      const hashText = codeEl ? (codeEl.textContent || "").trim() : "";
      if (!hashText) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(hashText)
          .then(function () {
            const orig = btn.textContent;
            btn.textContent = "✓ Đã chép";
            setTimeout(function () {
              btn.textContent = orig;
            }, 1800);
          })
          .catch(function () {});
      }
    });
  });
})();
