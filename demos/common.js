"use strict";
// The theme persists across visits. Language follows the current tab.
const $ = (id) => document.getElementById(id);
function pref(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch {
    /* Preferences are optional on file:// and in private windows. */
  }
}
const root = document.documentElement;
let fa = getTabLanguage() === "fa";
const lang = (en, persian) => (fa ? persian : en);
const fmt = (n) => n.toLocaleString(fa ? "fa-IR" : "en-US", { maximumFractionDigits: 1 });
const navLabels = window.MJZ_NAV_LABELS || {};

const bilingual = [...document.querySelectorAll("[data-fa]")];
for (const item of bilingual) item.dataset.en = item.textContent;

function displayTheme() {
  const toggle = $("themeToggleBtn");
  if (!toggle) return;
  toggle.setAttribute("aria-pressed", String(root.classList.contains("dark")));
  if (navLabels.theme_label) {
    toggle.setAttribute("aria-label", lang(...navLabels.theme_label));
  }
}

function updateHomeLinks() {
  const homePrefix = fa ? "../fa/" : "../";
  document
    .querySelectorAll("#siteHeader a[data-section], #siteHeader a[data-home-link]")
    .forEach((a) => {
      const hash = a.hash || "#top";
      a.setAttribute("href", homePrefix + hash);
    });
  const backLink = document.querySelector("main a.back");
  if (backLink && backLink.hash) {
    backLink.setAttribute("href", homePrefix + backLink.hash);
  }
}

function localize() {
  root.dir = fa ? "rtl" : "ltr";
  root.lang = fa ? "fa" : "en";
  const toggleText = $("langToggleText");
  if (toggleText) {
    toggleText.textContent = fa ? "English" : "فارسی";
    toggleText.setAttribute("lang", fa ? "en" : "fa");
  }
  const langBtn = $("langToggleBtn");
  if (langBtn && navLabels.language_to_en && navLabels.language_to_fa) {
    langBtn.setAttribute(
      "aria-label",
      lang(...navLabels[fa ? "language_to_en" : "language_to_fa"])
    );
  }
  for (const el of document.querySelectorAll("#siteHeader [data-i18n]")) {
    const entry = navLabels[el.dataset.i18n];
    if (entry) el.textContent = lang(...entry);
  }
  if (navLabels.primary_nav_label) {
    $("desktopNav")?.setAttribute("aria-label", lang(...navLabels.primary_nav_label));
  }
  if (navLabels.mobile_nav_label) {
    $("mobileMenu")?.setAttribute("aria-label", lang(...navLabels.mobile_nav_label));
  }
  const footerNav = document.querySelector("footer nav");
  if (footerNav) {
    footerNav.setAttribute("aria-label", lang("Interactive demos", "دموهای تعاملی"));
  }
  for (const item of bilingual) item.textContent = item.dataset[root.lang];
  const h1 = document.querySelector("h1");
  if (h1 && navLabels.nav_name) {
    document.title = h1.textContent + " | " + lang(...navLabels.nav_name);
  }
  updateHomeLinks();
  const mobileMenu = $("mobileMenu");
  if (mobileMenu) updateMobileMenuButton(!mobileMenu.classList.contains("hidden"));
  displayTheme();
}

function toggleLanguage() {
  fa = !fa;
  saveTabLanguage(fa ? "fa" : "en");
  localize();
  document.dispatchEvent(new Event("languagechange"));
}

function toggleTheme() {
  const dark = root.classList.toggle("dark");
  pref("mjz_theme", dark ? "dark" : "light");
  displayTheme();
}

function readout(value, en, persian) {
  $("liveValue").textContent = value;
  $("liveLabel").textContent = lang(en, persian);
}

root.classList.toggle("dark", pref("mjz_theme") !== "light");
$("langToggleBtn")?.addEventListener("click", toggleLanguage);
$("themeToggleBtn")?.addEventListener("click", toggleTheme);
localize();

function selectTab(ids, index) {
  ids.forEach((id, i) => $(id).setAttribute("aria-pressed", String(index === i)));
}

function node(tag, text, className = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = className;
  return el;
}

function bar(label, value, width, base = false) {
  const row = node("div", "", "row");
  row.append(node("span", label), node("output", value));
  const track = node("div", "", base ? "track base" : "track");
  const fill = node("i", "");
  fill.style.width = width + "%";
  track.append(fill);
  return [row, track];
}

window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  root.classList.toggle("dark", pref("mjz_theme") !== "light");
  fa = getTabLanguage() === "fa";
  localize();
  document.dispatchEvent(new Event("languagechange"));
});
