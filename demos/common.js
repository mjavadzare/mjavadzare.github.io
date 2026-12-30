"use strict";
// The theme persists across visits. Language follows the current tab.
const $ = id => document.getElementById(id);
function pref(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch { /* Preferences are optional on file:// and in private windows. */ }
}
const root = document.documentElement;
let fa = getTabLanguage() === "fa";
const lang = (en, persian) => fa ? persian : en;
const fmt = n => n.toLocaleString(fa ? "fa-IR" : "en-US", {maximumFractionDigits:1});
const navLabels = {
  "btn_download_cv": [
    "Download CV (PDF)",
    "دانلود رزومه (PDF)"
  ],
  "nav_about": [
    "About",
    "درباره من"
  ],
  "nav_research": [
    "Research",
    "پژوهش‌ها"
  ],
  "nav_education": [
    "Education",
    "تحصیلات"
  ],
  "theme_label": [
    "Dark theme",
    "حالت تیره"
  ],
  "nav_skills": [
    "Skills",
    "مهارت‌ها"
  ],
  "language_to_fa": [
    "Switch to Persian",
    "تغییر زبان به فارسی"
  ],
  "primary_nav_label": [
    "Primary navigation",
    "ناوبری اصلی"
  ],
  "nav_projects": [
    "Projects",
    "پروژه‌ها"
  ],
  "nav_role": [
    "AI Researcher • University of Tehran",
    "پژوهشگر هوش مصنوعی • دانشگاه تهران"
  ],
  "nav_cv_btn": [
    "Resume (PDF)",
    "رزومه (PDF)"
  ],
  "nav_name": [
    "Mohammad Javad Zare",
    "محمدجواد زارع"
  ],
  "language_to_en": [
    "Switch to English",
    "تغییر زبان به انگلیسی"
  ],
  "nav_contact": [
    "Contact",
    "تماس"
  ],
  "nav_certs": [
    "Volunteering & Certs",
    "داوطلبانه و گواهینامه‌ها"
  ]
};
const bilingual = [...document.querySelectorAll("[data-fa]")];
for (const item of bilingual) item.dataset.en = item.textContent;
function displayTheme(){
  const toggle=$("themeToggleBtn");
  toggle.setAttribute("aria-pressed",String(root.classList.contains("dark")));
  toggle.setAttribute("aria-label",lang(...navLabels.theme_label));
}
function localize() {
  root.dir=fa?"rtl":"ltr";
  root.lang=fa?"fa":"en";
  const toggleText = $("langToggleText");
  toggleText.textContent=fa?"English":"فارسی";
  toggleText.setAttribute("lang", fa ? "en" : "fa");
  $("langToggleBtn").setAttribute("aria-label",lang(...navLabels[fa?"language_to_en":"language_to_fa"]));
  for(const el of document.querySelectorAll("#siteHeader [data-i18n]")){
    el.textContent=lang(...navLabels[el.dataset.i18n]);
  }
  for(const nav of document.querySelectorAll("#siteHeader nav"))nav.setAttribute("aria-label",lang(...navLabels.primary_nav_label));
  for (const item of bilingual) item.textContent=item.dataset[root.lang];
  document.title=document.querySelector("h1").textContent+" | "+lang(...navLabels.nav_name);
  updateMobileMenuButton(!$("mobileMenu").classList.contains("hidden"));
  displayTheme();
}
function toggleLanguage(){
  fa = !fa;
  saveTabLanguage(fa ? "fa" : "en");
  localize();
  document.dispatchEvent(new Event("languagechange"));
}
function toggleTheme(){
  const dark=root.classList.toggle("dark");
  pref("mjz_theme",dark?"dark":"light");
  displayTheme();
}
function readout(value,en,persian){
  $("liveValue").textContent=value;
  $("liveLabel").textContent=lang(en,persian);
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
  row.append(node("span",label),node("output",value));
  const track = node("div","",base ? "track base" : "track");
  const fill = node("i","");
  fill.style.width = width + "%";
  track.append(fill);
  return [row,track];
}

window.addEventListener("pageshow",event=>{
  if(!event.persisted)return;
  root.classList.toggle("dark",pref("mjz_theme")!=="light");
  fa = getTabLanguage() === "fa";
  localize();
  document.dispatchEvent(new Event("languagechange"));
});
