(function () {
  "use strict";

  // Anti-framing defense (Clickjacking guard on static GitHub Pages)
  try {
    if (window.top !== window.self) {
      document.documentElement.style.display = "none";
      return;
    }
  } catch (_) {
    document.documentElement.style.display = "none";
    return;
  }

  const toggleBtn = document.getElementById("duckchess-toggle");
  const cardsPanel = document.getElementById("duckchess-cards");
  if (toggleBtn && cardsPanel) {
    toggleBtn.addEventListener("click", function () {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      cardsPanel.classList.toggle("is-collapsed", expanded);
    });
  }

  const video = document.getElementById("bg-video");
  const soundBtn = document.getElementById("sound-toggle");
  const iconMuted = document.getElementById("icon-muted");
  const iconUnmuted = document.getElementById("icon-unmuted");
  const soundHint = document.getElementById("sound-hint");
  let userExplicitlyMuted = false;
  let waitingForFirstGesture = false;

  function syncSoundUI() {
    if (!video || !iconMuted || !iconUnmuted || !soundHint || !soundBtn) return;
    const isMuted = video.muted || video.paused;
    iconMuted.style.display = isMuted ? "block" : "none";
    iconUnmuted.style.display = isMuted ? "none" : "block";
    const showHint = isMuted && waitingForFirstGesture && !userExplicitlyMuted;
    soundHint.style.display = showHint ? "inline" : "none";
    soundBtn.classList.toggle("icon-only", !showHint);
  }

  const unlockEvents = ["pointerdown", "touchstart", "mousedown", "keydown", "click"];

  function removeUnlockListeners() {
    unlockEvents.forEach(function (evt) {
      window.removeEventListener(evt, unlockAudioOnGesture, true);
    });
  }

  function unlockAudioOnGesture(e) {
    if (userExplicitlyMuted) {
      removeUnlockListeners();
      return;
    }
    if (e && soundBtn && soundBtn.contains(e.target)) {
      return;
    }
    video.muted = false;
    video.volume = 1.0;
    const p = video.play();
    if (p && typeof p.then === "function") {
      p.then(function () {
        waitingForFirstGesture = false;
        removeUnlockListeners();
        syncSoundUI();
      }).catch(function () {});
    } else {
      waitingForFirstGesture = false;
      removeUnlockListeners();
      syncSoundUI();
    }
  }

  function attemptAutoplayWithSound() {
    if (!video) return;
    video.defaultMuted = false;
    video.muted = false;
    video.volume = 1.0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(function () {
          waitingForFirstGesture = false;
          syncSoundUI();
        })
        .catch(function () {
          waitingForFirstGesture = true;
          video.muted = true;
          video.play().catch(function () {});
          syncSoundUI();
          unlockEvents.forEach(function (evt) {
            window.addEventListener(evt, unlockAudioOnGesture, true);
          });
        });
    }
  }

  if (soundBtn && video) {
    soundBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (video.muted || video.paused) {
        userExplicitlyMuted = false;
        waitingForFirstGesture = false;
        removeUnlockListeners();
        video.muted = false;
        video.volume = 1.0;
        video.play().catch(function () {});
      } else {
        userExplicitlyMuted = true;
        waitingForFirstGesture = false;
        removeUnlockListeners();
        video.muted = true;
      }
      syncSoundUI();
    });
    attemptAutoplayWithSound();
  }

  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  document.querySelectorAll(".card-more-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const url = btn.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(url)
          .then(function () {
            showToast("Đã sao chép link! Dán vào Chrome/Safari nếu TikTok chặn tải file.");
          })
          .catch(function () {
            window.prompt("Sao chép liên kết:", url);
          });
      } else {
        window.prompt("Sao chép liên kết:", url);
      }
    });
  });
})();
