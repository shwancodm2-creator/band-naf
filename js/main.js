/* ==================================================
       1. مدیریت لودر
    ================================================== */
window.addEventListener("load", () => {
  window.setTimeout(() => {
    document.getElementById("loader")?.classList.add("hide");
    document.body.classList.remove("loading");
  }, 1800);
});
/* ==================================================
       2. نمایش عناصر هنگام اسکرول
    ================================================== */
const revealElements = document.querySelectorAll(".reveal, .menu-wrap");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.18 },
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  // نمایش عادی عناصر در مرورگرهای قدیمی‌تر
  revealElements.forEach((element) => element.classList.add("visible"));
}

const aboutTabs = document.querySelectorAll(".about-tab");
const aboutPanels = document.querySelectorAll(".about-panel");

aboutTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;

    aboutTabs.forEach((item) => {
      item.classList.remove("active");
    });

    aboutPanels.forEach((panel) => {
      panel.classList.remove("active");
      panel.hidden = true;
    });

    tab.classList.add("active");

    const selectedPanel = document.getElementById(target);

    if (selectedPanel) {
      selectedPanel.hidden = false;
      selectedPanel.classList.add("active");
    }
  });
});
/* ==================================================
   3. موسیقی پس‌زمینه سایت
================================================== */

/* ==================================================
   3. موسیقی پس‌زمینه سایت با حفظ زمان پخش
================================================== */

(() => {
  const STORAGE_KEY = "bandNafMusicState";

  const audio = new Audio(
    new URL(
      "../assets/audio/original/site-background.mp3",
      document.currentScript.src,
    ).href,
  );

  audio.loop = true;
  audio.volume = 0.35;
  audio.preload = "auto";

  const musicButton = document.createElement("button");

  musicButton.id = "siteMusicToggle";
  musicButton.type = "button";
  musicButton.textContent = "▶ پخش موسیقی";
  musicButton.setAttribute("aria-label", "پخش موسیقی پس‌زمینه");
  musicButton.setAttribute("aria-pressed", "false");

  musicButton.style.cssText = `
    position: fixed;
    bottom: 22px;
    left: 22px;
    z-index: 9999;
    padding: 12px 18px;
    border: 1px solid rgba(255,255,255,0.35);
    border-radius: 30px;
    background: rgba(15,15,15,0.85);
    color: white;
    font-family: inherit;
    font-size: 13px;
    cursor: pointer;
    backdrop-filter: blur(8px);
  `;

  document.body.appendChild(musicButton);

  function updateMusicButton() {
    if (audio.paused) {
      musicButton.textContent = "▶ پخش موسیقی";
      musicButton.setAttribute("aria-pressed", "false");
      musicButton.setAttribute("aria-label", "پخش موسیقی پس‌زمینه");
    } else {
      musicButton.textContent = "Ⅱ قطع موسیقی";
      musicButton.setAttribute("aria-pressed", "true");
      musicButton.setAttribute("aria-label", "قطع موسیقی پس‌زمینه");
    }
  }

  function removeInteractionListeners() {
    document.removeEventListener("pointerdown", firstInteraction);
    document.removeEventListener("keydown", firstInteraction);
  }

  function startMusic() {
    audio
      .play()
      .then(() => {
        updateMusicButton();
        removeInteractionListeners();
      })
      .catch(() => {
        updateMusicButton();
      });
  }

  function firstInteraction(event) {
    if (event.target.closest("#siteMusicToggle")) return;
    startMusic();
  }

  // ذخیره زمان و وضعیت موسیقی هنگام خروج از صفحه
  window.addEventListener("pagehide", () => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          time: audio.currentTime,
          playing: !audio.paused,
        }),
      );
    } catch (error) {
      console.error("Music state save error:", error);
    }
  });

  // بازیابی زمان پخش در صفحه جدید
  let savedState = null;

  try {
    savedState = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  } catch (error) {
    console.error("Music state restore error:", error);
  }

  if (savedState && Number.isFinite(savedState.time)) {
    audio.addEventListener(
      "loadedmetadata",
      () => {
        if (savedState.time < audio.duration) {
          audio.currentTime = savedState.time;
        }

        if (savedState.playing) {
          startMusic();
        } else {
          updateMusicButton();
        }
      },
      { once: true },
    );
  }

  // شروع موسیقی با اولین تعامل کاربر، در صورت نیاز
  document.addEventListener("pointerdown", firstInteraction);
  document.addEventListener("keydown", firstInteraction);

  // کنترل دستی موسیقی
  musicButton.addEventListener("click", () => {
    if (audio.paused) {
      startMusic();
    } else {
      audio.pause();
      updateMusicButton();
    }
  });
})();
