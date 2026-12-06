/* Minimal progressive enhancement for OneTake static pages */
(function () {
  "use strict";

  // 1. Highlight the download card matching the visitor's OS without hiding other platforms.
  function highlightCurrentPlatform() {
    var cards = document.querySelectorAll("[data-platform]");
    if (!cards.length) return;

    var ua = (navigator.userAgent || "").toLowerCase();
    var platform = "";
    if (ua.indexOf("win") !== -1) {
      platform = "windows";
    } else if (ua.indexOf("mac") !== -1) {
      platform = "macos";
    } else if (ua.indexOf("linux") !== -1 && ua.indexOf("android") === -1) {
      platform = "linux";
    }

    if (!platform) return;
    cards.forEach(function (card) {
      if (card.getAttribute("data-platform") === platform) {
        card.classList.add("is-recommended");
      }
    });
  }

  // 2. Native <dialog> screenshot lightbox with keyboard and backdrop dismissal.
  function setupLightbox() {
    var dialog = document.getElementById("screenshot-lightbox");
    if (!dialog || typeof dialog.showModal !== "function") return;

    var imgEl = dialog.querySelector(".lightbox-img");
    var captionEl = dialog.querySelector(".lightbox-caption");
    var closeBtn = dialog.querySelector("[data-lightbox-close]");
    var lastTrigger = null;

    document.querySelectorAll("[data-lightbox-src]").forEach(function (trigger) {
      trigger.addEventListener("click", function (event) {
        event.preventDefault();
        lastTrigger = trigger;
        imgEl.src = trigger.getAttribute("data-lightbox-src");
        imgEl.alt = trigger.getAttribute("data-lightbox-alt") || "";
        captionEl.textContent = trigger.getAttribute("data-lightbox-caption") || "";
        dialog.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dialog.close();
      });
    }

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", function () {
      imgEl.removeAttribute("src");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    });
  }

  // 3. Copy buttons for verification commands.
  function setupCopyButtons() {
    if (!navigator.clipboard || !navigator.clipboard.writeText) return;

    document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-copy-target");
        var target = document.getElementById(targetId);
        if (!target) return;

        var originalLabel = btn.textContent;
        var copiedLabel = btn.getAttribute("data-copied-label") || "Copied";
        navigator.clipboard.writeText(target.textContent.trim()).then(function () {
          btn.textContent = copiedLabel;
          window.setTimeout(function () {
            btn.textContent = originalLabel;
          }, 1800);
        });
      });
    });
  }

  highlightCurrentPlatform();
  setupLightbox();
  setupCopyButtons();
})();
