(function () {
  "use strict";

  // OWASP Fail-Closed Anti-Framing Guard (blocks <iframe sandbox> without allow-scripts too)
  try {
    if (window.self === window.top) {
      document.documentElement.classList.add("frame-safe");
    } else {
      return;
    }
  } catch (_) {
    return;
  }

  const btns = document.querySelectorAll(".tab-btn");
  const panels = {
    ios: document.getElementById("panel-ios"),
    pc: document.getElementById("panel-pc"),
    android: document.getElementById("panel-android")
  };

  function activate(key) {
    btns.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-tab") === key);
    });
    Object.keys(panels).forEach(function (k) {
      if (panels[k]) {
        panels[k].classList.toggle("active", k === key);
      }
    });
  }

  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      activate(b.getAttribute("data-tab"));
    });
  });

  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) {
    activate("android");
  } else if (
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  ) {
    activate("ios");
  } else {
    activate("pc");
  }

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
