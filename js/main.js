/* ==================================================
       1. مدیریت لودر
    ================================================== */
window.addEventListener("load", () => {
  window.setTimeout(() => {
    document.getElementById("loader")?.classList.add("hide");
    document.body.classList.remove("loading");
  }, 3000);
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
    });

    tab.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});
