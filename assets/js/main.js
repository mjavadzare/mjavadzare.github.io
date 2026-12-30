"use strict";

/* =====================================================================
   PORTFOLIO INTERACTIVITY (STATICALLY LOCALIZED EN & FA PAGES)
   ===================================================================== */
const currentLang = document.documentElement.lang === "fa" ? "fa" : "en";
const isFa = currentLang === "fa";

const UI_STRINGS = isFa
  ? {
      theme_label: "حالت تیره",
      filter_results: "نمایش {count} پروژه",
      toast_copied: "آدرس ایمیل کپی شد!",
      toast_bibtex_copied: "ارجاع BibTeX کپی شد!",
      toast_copy_failed: "کپی انجام نشد؛ لطفاً آن را دستی کپی کنید.",
      ece_raw_status: "۱۰۰٪ خطای خام (مبنا · T = 1.00)",
      ece_scaled_status: "۹۱٫۲٪ خطای خام · بدون تغییر در درجه‌ها",
    }
  : {
      theme_label: "Dark theme",
      filter_results: "{count} projects shown",
      toast_copied: "Email copied to clipboard!",
      toast_bibtex_copied: "BibTeX copied to clipboard!",
      toast_copy_failed: "Could not copy text. Please copy it manually.",
      ece_raw_status: "100% raw baseline (T = 1.0000)",
      ece_scaled_status: "91.2% of raw ECE · Grades unchanged",
    };

function readPreference(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* Storage is optional. */
  }
}

/* =====================================================================
   1. DARK / LIGHT THEME PERSISTENCE (DEFAULT DARK)
   ===================================================================== */
function updateThemeButton(isDark) {
  const button = document.getElementById("themeToggleBtn");
  if (!button) return;
  button.setAttribute("aria-pressed", String(isDark));
  button.setAttribute("aria-label", UI_STRINGS.theme_label);
  const themeColor = document.querySelector("[name=theme-color]");
  if (themeColor) {
    themeColor.setAttribute("content", isDark ? "#091413" : "#f4f9f6");
  }
}

function initTheme() {
  const isDark = readPreference("mjz_theme") !== "light";
  document.documentElement.classList.toggle("dark", isDark);
  updateThemeButton(isDark);
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  savePreference("mjz_theme", isDark ? "dark" : "light");
  updateThemeButton(isDark);
}

/* =====================================================================
   2. CALIBRATION MODE TOGGLE (REAL RESNET-50 HELD-OUT ECE)
   ===================================================================== */
function setCalibrationMode(mode) {
  const isRaw = mode === "raw";
  const rawBtn = document.getElementById("calibRawBtn");
  const scaledBtn = document.getElementById("calibScaledBtn");
  const valEce = document.getElementById("valEce");
  const valEceSub = document.getElementById("valEceSub");
  const eceBarStatus = document.getElementById("eceBarStatus");
  const eceBarFill = document.getElementById("eceBarFill");
  if (!rawBtn || !scaledBtn || !valEce || !valEceSub || !eceBarStatus || !eceBarFill) {
    return;
  }

  rawBtn.setAttribute("aria-pressed", String(isRaw));
  scaledBtn.setAttribute("aria-pressed", String(!isRaw));
  eceBarFill.setAttribute("data-mode", isRaw ? "raw" : "scaled");

  if (isRaw) {
    valEce.textContent = "0.0477";
    valEce.className = "text-base font-semibold text-slate-300 mt-0.5";
    valEceSub.textContent = "Uncalibrated · T = 1.0000";
    valEceSub.className = "text-[11px] text-[#9cbdaf] mt-0.5";
    eceBarStatus.textContent = UI_STRINGS.ece_raw_status;
    eceBarStatus.className = "text-[#9cbdaf] font-medium";
  } else {
    valEce.textContent = "0.0435";
    valEce.className = "text-base font-semibold text-[#B0E4CC] mt-0.5";
    valEceSub.textContent = "-8.9% · T = 0.9196";
    valEceSub.className = "text-[11px] text-[#B0E4CC] mt-0.5";
    eceBarStatus.textContent = UI_STRINGS.ece_scaled_status;
    eceBarStatus.className = "text-[#B0E4CC] font-medium";
  }
}

/* =====================================================================
   3. REAL 5-CLASS RESNET-50 EVALUATION BREAKDOWN (n = 733)
   ===================================================================== */
const DR_GRADES = [
  {
    en: "No DR (non-referable)",
    fa: "بدون عارضه (بدون ارجاع)",
    exact: 353,
    total: 361,
    groupCorrect: 360,
    referable: false,
  },
  {
    en: "Mild (non-referable)",
    fa: "خفیف (بدون ارجاع)",
    exact: 48,
    total: 74,
    groupCorrect: 52,
    referable: false,
  },
  {
    en: "Moderate (referable)",
    fa: "متوسط (نیازمند ارجاع)",
    exact: 170,
    total: 200,
    groupCorrect: 184,
    referable: true,
  },
  {
    en: "Severe (referable)",
    fa: "شدید (نیازمند ارجاع)",
    exact: 17,
    total: 39,
    groupCorrect: 39,
    referable: true,
  },
  {
    en: "PDR (referable)",
    fa: "تکثیری PDR (نیازمند ارجاع)",
    exact: 29,
    total: 59,
    groupCorrect: 56,
    referable: true,
  },
];

let selectedGradeIdx = 2;

function renderGradeInsight() {
  const insight = document.getElementById("gradeInsight");
  if (!insight) return;
  const g = DR_GRADES[selectedGradeIdx] || DR_GRADES[2];
  const exactPct = ((100 * g.exact) / g.total).toFixed(1);
  const groupPct = ((100 * g.groupCorrect) / g.total).toFixed(1);

  document.querySelectorAll("#drGradeChart .grade-bar-btn").forEach((btn) => {
    const isSelected = Number(btn.getAttribute("data-grade-idx")) === selectedGradeIdx;
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  if (isFa) {
    const fmt = (n) => n.toLocaleString("fa-IR");
    const fmtPct = (v) => Number(v).toLocaleString("fa-IR", { minimumFractionDigits: 1 }) + "٪";
    const groupLabel = g.referable ? "در گروه ارجاع تشخیص داده شد" : "در گروه بدون ارجاع ماند";
    insight.setAttribute("dir", "rtl");
    insight.textContent = `${g.fa}: ${fmt(g.exact)} از ${fmt(g.total)} دقیق (${fmtPct(exactPct)}) · ${fmt(g.groupCorrect)} از ${fmt(g.total)} ${groupLabel} (${fmtPct(groupPct)}).`;
  } else {
    const groupLabel = g.referable ? "flagged referable" : "kept non-referable";
    insight.setAttribute("dir", "ltr");
    insight.textContent = `${g.en}: ${g.exact}/${g.total} exact (${exactPct}%) · ${g.groupCorrect}/${g.total} ${groupLabel} (${groupPct}%).`;
  }
}

function initEvaluationChart() {
  document.querySelectorAll("#drGradeChart .grade-bar-btn").forEach((btn) => {
    const idx = Number(btn.getAttribute("data-grade-idx"));
    const select = () => {
      selectedGradeIdx = idx;
      renderGradeInsight();
    };
    btn.addEventListener("click", select);
    btn.addEventListener("mouseenter", select);
  });
  renderGradeInsight();
}

/* =====================================================================
   4. MULTI-CATEGORY PROJECT FILTERING WITH LIVE COUNTS
   ===================================================================== */
let projFilterTimer = null;

function updateProjectCounts() {
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const locale = isFa ? "fa-IR" : "en-US";
  document.querySelectorAll(".proj-filter-btn").forEach((btn) => {
    const category = btn.getAttribute("data-filter");
    const countEl = btn.querySelector(".filter-count");
    if (!countEl) return;
    const count =
      category === "all"
        ? cards.length
        : cards.filter((card) =>
            (card.getAttribute("data-categories") || "").split(/\s+/).includes(category)
          ).length;
    countEl.textContent = count.toLocaleString(locale);
  });

  const activeFilter =
    document.querySelector('.proj-filter-btn[aria-pressed="true"]')?.getAttribute("data-filter") ||
    "all";
  const visibleCount =
    activeFilter === "all"
      ? cards.length
      : cards.filter((card) =>
          (card.getAttribute("data-categories") || "").split(/\s+/).includes(activeFilter)
        ).length;
  const status = document.getElementById("projectFilterStatus");
  if (status) {
    status.textContent = UI_STRINGS.filter_results.replace(
      "{count}",
      visibleCount.toLocaleString(locale)
    );
  }
}

function filterProjects(category) {
  const cards = document.querySelectorAll(".project-card");
  const locale = isFa ? "fa-IR" : "en-US";

  document.querySelectorAll(".proj-filter-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-filter") === category));
  });

  clearTimeout(projFilterTimer);
  cards.forEach((c) => c.classList.add("is-filtering-out"));

  projFilterTimer = setTimeout(() => {
    let visibleCount = 0;
    cards.forEach((card) => {
      const cats = (card.getAttribute("data-categories") || "").split(/\s+/);
      const show = category === "all" || cats.includes(category);
      card.style.display = show ? "flex" : "none";
      if (show) visibleCount += 1;
    });
    const status = document.getElementById("projectFilterStatus");
    if (status) {
      status.textContent = UI_STRINGS.filter_results.replace(
        "{count}",
        visibleCount.toLocaleString(locale)
      );
    }
    requestAnimationFrame(() => {
      cards.forEach((card) => {
        if (card.style.display !== "none") {
          card.classList.remove("is-filtering-out");
        }
      });
    });
  }, 140);
}

/* =====================================================================
   5. CLIPBOARD COPY, SCROLLSPY, REVEAL & SPOTLIGHT
   ===================================================================== */
const SVG_CHECK_PATH =
  "M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z";
const SVG_OK_PATH =
  "M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z";
const SVG_ERR_PATH =
  "M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24V264c0 13.3-10.7 24-24 24s-24-10.7-24-24V152c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z";

let toastTimeout = null;
async function copyText(textToCopy, triggerBtn) {
  let copied = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(textToCopy);
      copied = true;
    } catch {
      /* Fall through to the legacy copy method for restricted contexts. */
    }
  }

  if (!copied) {
    const tempInput = document.createElement("textarea");
    tempInput.value = textToCopy;
    tempInput.setAttribute("readonly", "");
    tempInput.setAttribute("aria-hidden", "true");
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.focus();
    tempInput.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    tempInput.remove();
  }

  if (copied && triggerBtn) {
    const iconEl = triggerBtn.querySelector("[data-copy-icon]");
    if (iconEl) {
      if (!iconEl.dataset.originalHtml) {
        iconEl.dataset.originalHtml = iconEl.innerHTML;
        iconEl.dataset.originalVb = iconEl.getAttribute("viewBox") || "";
        iconEl.dataset.originalClass = iconEl.getAttribute("class") || "";
      }
      iconEl.setAttribute("viewBox", "0 0 448 512");
      iconEl.setAttribute("class", "svg-icon text-[#408A71] dark:text-[#B0E4CC] shrink-0");
      iconEl.innerHTML = `<path d="${SVG_CHECK_PATH}"/>`;
      clearTimeout(triggerBtn._copyTimer);
      triggerBtn._copyTimer = setTimeout(() => {
        iconEl.setAttribute("viewBox", iconEl.dataset.originalVb);
        iconEl.setAttribute("class", iconEl.dataset.originalClass);
        iconEl.innerHTML = iconEl.dataset.originalHtml;
        delete iconEl.dataset.originalHtml;
        delete iconEl.dataset.originalVb;
        delete iconEl.dataset.originalClass;
      }, 2000);
    }
  }

  const toast = document.getElementById("toastNotification");
  const toastMsg = document.getElementById("toastMessage");
  const toastIcon = toast?.querySelector("svg");
  if (toast && toastMsg) {
    const okKey = triggerBtn?.getAttribute("data-toast-key") || "toast_copied";
    toastMsg.textContent = copied
      ? UI_STRINGS[okKey] || UI_STRINGS.toast_copied
      : UI_STRINGS.toast_copy_failed;
    if (toastIcon) {
      toastIcon.setAttribute("viewBox", "0 0 512 512");
      toastIcon.innerHTML = `<path d="${copied ? SVG_OK_PATH : SVG_ERR_PATH}"/>`;
    }
    toast.classList.remove("translate-y-16", "opacity-0");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.add("translate-y-16", "opacity-0"), 3200);
  }
  return copied;
}

function scrollToTop() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

let scrollUIFrame = null;
function scheduleScrollUI() {
  if (scrollUIFrame !== null) return;
  scrollUIFrame = requestAnimationFrame(() => {
    scrollUIFrame = null;
    handleScrollUI();
  });
}

let sections = [];
let navLinks = [];
let activeSection;

function updateActiveSection(atEnd) {
  const marker = Math.max(125, window.innerHeight * 0.28);
  const target = atEnd
    ? sections.at(-1)
    : sections.filter((section) => section.getBoundingClientRect().top <= marker).at(-1);
  if (!target || target.id === activeSection) return;
  activeSection = target.id;
  for (const link of navLinks) {
    const active = link.hash === "#" + activeSection;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function handleScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const docHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

  updateActiveSection(docHeight > 0 && scrollTop >= docHeight - 2);
  const bar = document.getElementById("readingProgressBar");
  if (bar) bar.style.width = `${progress}%`;

  const backToTop = document.getElementById("floatingBackToTop");
  if (backToTop) {
    backToTop.tabIndex = scrollTop > 400 ? 0 : -1;
    if (scrollTop > 400) {
      backToTop.classList.remove("opacity-0", "translate-y-4", "pointer-events-none");
    } else {
      backToTop.classList.add("opacity-0", "translate-y-4", "pointer-events-none");
    }
  }
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("reveal-enabled");
  const obs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -36px 0px" }
  );
  revealEls.forEach((el) => obs.observe(el));
}

function initCardSpotlights() {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

/* =====================================================================
   6. BOOTSTRAP
   ===================================================================== */
function bindEvents() {
  document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);
  document.getElementById("floatingBackToTop")?.addEventListener("click", scrollToTop);

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), btn));
  });

  document.querySelectorAll(".proj-filter-btn[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => filterProjects(btn.getAttribute("data-filter")));
  });

  document.querySelectorAll("[data-calib-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setCalibrationMode(btn.getAttribute("data-calib-mode")));
  });
}

window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    initTheme();
    scheduleScrollUI();
  }
});

document.addEventListener(
  "DOMContentLoaded",
  () => {
    // Sync tab language so interactive demos opened from / or /fa/ match this page.
    if (typeof saveTabLanguage === "function") saveTabLanguage(currentLang);
    sections = [...document.querySelectorAll("main section[id]")];
    navLinks = [...document.querySelectorAll('#desktopNav .nav-link, #mobileMenu a[href^="#"]')];
    bindEvents();
    initTheme();
    updateProjectCounts();
    initEvaluationChart();
    window.addEventListener("resize", scheduleScrollUI, { passive: true });
    initScrollReveal();
    initCardSpotlights();
    handleScrollUI();
    window.addEventListener("scroll", scheduleScrollUI, { passive: true });
  },
  { once: true }
);
