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

/* مدیریت چهار بخش نمایشنامه */

/* =========================================
   مدیریت چهار بخش نمایشنامه
========================================= */

const scriptButtons = document.querySelectorAll(".script-section-button");
const scriptReadingArea = document.getElementById("scriptReadingArea");
const scriptSectionTitle = document.getElementById("scriptSectionTitle");
const scriptSectionText = document.getElementById("scriptSectionText");

const scriptSections = {
  1: [
    `کارمند دانشگاه: اینجا موندن فقط سؤالاتتون رو بیشتر می‌کنه.`,
    `برادر: چطور اومدید اینجا؟`,
    `کارمند دانشگاه: منم دنبال جواب یه‌سری سؤال بودم، ولی چیز جدیدی دستگیرم نشد.`,
    `برادر: مگه شما از چیزی خبر دارید؟`,
    `کارمند دانشگاه: کم‌وبیش در جریان یه‌سری چیزا بودم.`,
    `دوست: این دیگه کیه؟`,
    `برادر: کارمند دانشگاه... مثلاً چه چیزایی؟`,
    `کارمند دانشگاه: خب، ما زیاد نمی‌تونستیم حرف بزنیم؛ چون نامزدش همیشه یه ساعت قبل از تموم شدن کلاسش، جلو در دانشگاه منتظر بود و یه‌جورایی کشیک می‌داد. ولی بین کلاسا یا بعضی روزا که نامزدش نمی‌اومد دنبالش، حرف می‌زدیم. می‌گفت اون خیلی کتکش می‌زنه و از زندگیش راضی نیست. وقتی هم که کلاسش تموم می‌شد و می‌خواست بره سوار ماشین بشه، یه‌جوری بود انگار از نامزدش می‌ترسید یا حتی چندش‌آور بود واسش.`,
    `برادر: خبر دارید که چیکار کرده؟`,
    `کارمند دانشگاه: آره، تا حدودی.`,
    `برادر: کی متوجه این قضیه شدید؟`,
    `کارمند دانشگاه: تقریباً چهار شب پیش بهم گفت.`,
    `برادر: بهتون گفت؟`,
    `کارمند دانشگاه: راستش، اون با یه شماره ناشناس بهم زنگ زد و گفت بستریش کردن.`,
  ],

  2: [
    `جنین‌ها:
دهانم تب و لرز دارد... واژگان پست و گرانبار و تلخ و مهمل و واهی از پس زبان هرزه‌گوی من گذرگاهی برای بیرون جهیدن می‌جویند تا دندان‌های زرد و چرکینم دست از ریختن ادرار بر روی استخوان‌های جاماندهٔ سرم در مرداب تنم بردارند... انگشتانم سرد می‌شوند... زرد می‌شوند... طرد می‌شوند؛ زیرا دیگر نمی‌توانم تسخیر شدن چشمانم را به دست تصویر زنجیر بی‌تعبیر تقدیر بسپارم.

من جملهٔ «تو یک رذل و حرام‌زاده هستی» را در گوش خودم می‌خوانم؛ زیرا دیگر صدای خنده‌های خصمانهٔ مرده شوران گرمابه عذابم نمی‌دهد...

انگشتانم بی‌باکانه، به دور از دیدگان پدر و مادرم، روسپی‌گری می‌کنند تا چکه کردن قطرات جمع‌شده در لابه‌لای آجرهای سقف طویلهٔ پرزرق‌وبرق و دلنشین آن سوی شهر که پر از پروانه‌های بدکار و بدکردار است، قطع شود...

اشک‌هایم بوی مدفوع روان می‌دهند... می‌ریزمشان... باشد که دیگر رد پای نفرین از زمین‌های آدمیزادان و نیز خود آدمیزادپنداران پاک شود.`,
  ],

  3: [
    `شی: بابا، یه چیزی بگم؟`,
    `پدر: بگو عزیزم.`,
    `شی: دیشب توی خواب یه چیز عجیب دیدم.`,
    `پدر: چه چیزی؟`,
    `شی: توی خوابم دو تا بچه داشتم.`,
    `مادر: دو تا بچه؟ تو که خودت بچه‌ای!`,
    `شی: می‌دونم، ولی توی خواب این‌طور بود. اون دو تا بچه یه داستان برام تعریف کردن... خیلی قشنگ بود... وقتی بیدار شدم، ترسیدم که یادم بره. برای همین نوشتمش.`,
    `پدر: نوشتی؟`,
    `شی: می‌خوام قبل از شام براتون بخونمش.`,
    `مادر: خب، بخون ببینیم چی هست.`,
    `شی: دریا خشک شده بود... ماهی کوچولو قلبش از حرکت ایستاد... او ترسیده بود... خیلی بیشتر از خرگوش خسته‌ای که دندان‌های گرگی پیر زور می‌زند تا پوست نازک روی گلویش را پاره کند... ماهی کوچولو قلبش از حرکت ایستاد و رود نمی‌دانست روح او را به کجا باید ببرد.`,
    `پدر: این که یه قصه‌ست.`,
    `شی: آره... ولی توی خواب اون دو تا بچه گفتند که این دعاست.`,
  ],

  4: [
    `شی: چرا فکر می‌کنید همه‌چیزو می‌دونید؟`,
    `دوست: تو بهمون بگو.`,
    `شی: چرا اینو راه انداختی دنبال خودت؟`,
    `دوست: من چیزی بهش نگفتم، خودش اومد.`,
    `شی: من گفتم نمی‌خوام کسیو ببینم.`,
    `برادر: اگه همه‌چیو بهمون بگی، ما می‌ریم.`,
    `شی: دوباره مثل قبلاً پیله نکن. نمی‌خوام اینجا باشید.`,
    `برادر: ما فقط دنبال یه راهی هستیم که از اینجا ببریمت بیرون.`,
    `شی: اینجا خطرناکه. اگه یکم دیگه اینجا بمونید، ممکنه کور بشید یا حتی بمیرید.`,
    `برادر: نترس، نمی‌میریم... کور شدنم که مشکلی نداره.`,
    `شی: ناراحتی از این‌که اینجام؟`,
    `برادر: من نمی‌تونم تو رو توی این وضعیت ببینم.`,
    `شی: پس چرا گفتی بیان منو ببرن؟`,
    `برادر: من فکر می‌کردم این کار بهت کمک کنه.`,
    `شی: فکر می‌کردی؟ حال الانمو ببین. می‌دونی اصلاً بودن تو همچین جایی چه حسی داره؟ من دارم شبیه آدمایی که اینجان می‌شم. خیلی برام سخت بود که با شرایط اینجا کنار بیام، ولی الان دیگه عادت کردم. نمی‌خوام از اینجا بیام بیرون. نمی‌تونم.`,
  ],
};

scriptButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const sectionNumber = button.dataset.script;
    const lines = scriptSections[sectionNumber];

    if (!lines) return;

    scriptButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    scriptSectionTitle.textContent = `بخش ${sectionNumber}`;

    scriptSectionText.replaceChildren();

    lines.forEach((line) => {
      const paragraph = document.createElement("p");
      paragraph.className = "script-dialogue-line";

      const separator = line.indexOf(":");

      if (separator !== -1) {
        const speaker = document.createElement("strong");
        speaker.className = "script-speaker";
        speaker.textContent = line.slice(0, separator + 1);

        paragraph.appendChild(speaker);
        paragraph.appendChild(
          document.createTextNode(line.slice(separator + 1)),
        );
      } else {
        paragraph.textContent = line;
      }

      scriptSectionText.appendChild(paragraph);
    });

    scriptReadingArea.hidden = false;

    scriptReadingArea.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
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
