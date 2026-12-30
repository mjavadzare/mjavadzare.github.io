"use strict";
// Shared navigation for the portfolio and the five standalone demos.
// Only an explicit language choice carries over between pages in this tab.
function getTabLanguage() {
  try {
    return sessionStorage.getItem("mjz_lang") === "fa" ? "fa" : "en";
  } catch {
    return "en";
  }
}

function saveTabLanguage(lang) {
  try {
    if (lang === "fa") sessionStorage.setItem("mjz_lang", "fa");
    else sessionStorage.removeItem("mjz_lang");
  } catch {
    /* Language switching still works on the current page. */
  }
}

{
  const header = document.getElementById("siteHeader");
  if (header) {
    const demo = header.hasAttribute("data-demo");
    const base = demo ? "../" : "./";
    const home = demo ? "../index.html" : "";
    header.innerHTML = `<div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-2 sm:gap-4">
      <a href="${home}#top" class="flex items-center gap-2.5 sm:gap-3 group focus:outline-none min-w-0 lg:shrink-0 py-1"><div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#285A48] to-[#408A71] border border-[#B0E4CC]/30 flex items-center justify-center text-[#B0E4CC] font-display font-semibold text-sm sm:text-base shadow-md shadow-[#285A48]/20 group-hover:scale-105 transition-transform shrink-0">MZ</div><div class="flex flex-col justify-center min-w-0"><span class="font-display font-semibold text-sm sm:text-base lg:text-[17px] text-[#091413] dark:text-[#f2faf6] truncate lg:whitespace-nowrap leading-snug" data-i18n="nav_name">Mohammad Javad Zare</span><span class="hidden sm:block text-[11px] text-[#285A48] dark:text-[#B0E4CC]/80 font-mono truncate lg:whitespace-nowrap leading-normal" data-i18n="nav_role">AI Researcher • University of Tehran</span></div></a>
    <nav id="desktopNav" aria-label="Primary Navigation" data-i18n-aria-label="primary_nav_label" class="hidden xl:flex items-center justify-center gap-0.5 xl:gap-1.5 text-[13px] font-medium flex-1 px-2">
      <a href="${home}#about" data-section="about" class="nav-link lg:whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 rounded-full" data-i18n="nav_about">About</a>
      <a href="${home}#research" data-section="research" class="nav-link lg:whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 rounded-full" data-i18n="nav_research">Research</a>
      <a href="${home}#projects" data-section="projects" class="nav-link lg:whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 rounded-full" data-i18n="nav_projects">Projects</a>
      <a href="${home}#skills" data-section="skills" class="nav-link lg:whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 rounded-full" data-i18n="nav_skills">Skills</a>
      <a href="${home}#education" data-section="education" class="nav-link lg:whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 rounded-full" data-i18n="nav_education">Education</a>
      <a href="${home}#certifications" data-section="certifications" class="nav-link lg:whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 rounded-full" data-i18n="nav_certs">Volunteering &amp; Certs</a>
      <a href="${home}#contact" data-section="contact" class="nav-link lg:whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 rounded-full" data-i18n="nav_contact">Contact</a>
    </nav><div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
      <button id="langToggleBtn" type="button" class="shrink-0 h-9 sm:h-10 px-2.5 sm:px-3 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] hover:border-[#408A71] text-xs font-semibold text-[#091413] dark:text-[#B0E4CC] flex items-center gap-1.5 transition-all" aria-label="Switch to Persian"><i class="fa-solid fa-earth-americas text-[#408A71] dark:text-[#B0E4CC]" aria-hidden="true"></i><span id="langToggleText" lang="fa">فارسی</span></button>
      <button aria-label="Dark theme" aria-pressed="true" id="themeToggleBtn" type="button" class="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] hover:border-[#408A71] text-[#091413] dark:text-[#B0E4CC] flex items-center justify-center transition-all"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="moon" fill="currentColor" stroke="none" d="M15 2a10 10 0 1 0 7 16A10.6 10.6 0 0 1 15 2"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/></g></svg></button>
      <a href="${base}Mohammad-Javad-Zare-CV.pdf" download class="hidden sm:inline-flex items-center gap-2 lg:whitespace-nowrap shrink-0 h-9 sm:h-10 px-3.5 lg:px-4 rounded-xl bg-[#408A71] hover:bg-[#285A48] text-white text-xs font-semibold shadow-sm shadow-[#285A48]/25 transition-all"><i class="fa-solid fa-file-pdf text-[#B0E4CC]" aria-hidden="true"></i><span data-i18n="nav_cv_btn">Resume (PDF)</span></a>
      <button id="mobileMenuBtn" type="button" aria-expanded="false" aria-controls="mobileMenu" class="xl:hidden shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] text-[#091413] dark:text-[#B0E4CC] flex items-center justify-center transition-all" aria-label="Open Navigation Menu"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="bars" d="M4 6H20 M4 12H20 M4 18H20"/><path class="close" d="M5 5L19 19 M5 19L19 5"/></svg></button></div></div>
    <nav id="mobileMenu" data-i18n-aria-label="primary_nav_label" class="hidden xl:hidden w-full border-t border-[#285A48]/15 dark:border-[#285A48]/45 bg-white/95 dark:bg-[#0d1d1b]/95 glass-surface px-4 pt-3 pb-5 space-y-1 shadow-2xl">
      <a href="${home}#about" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_about">About</a>
      <a href="${home}#research" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_research">Research</a>
      <a href="${home}#projects" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_projects">Projects</a>
      <a href="${home}#skills" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_skills">Skills</a>
      <a href="${home}#education" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_education">Education</a>
      <a href="${home}#certifications" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_certs">Volunteering &amp; Certs</a>
      <a href="${home}#contact" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_contact">Contact</a><div class="pt-3">
      <a href="${base}Mohammad-Javad-Zare-CV.pdf" download class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#408A71] hover:bg-[#285A48] text-white text-xs font-semibold shadow-sm"><i class="fa-solid fa-file-arrow-down text-[#B0E4CC]" aria-hidden="true"></i><span data-i18n="btn_download_cv">Download CV (PDF)</span></a></div>
    </nav>`;

    const active = header.querySelector(
      demo ? '[data-section="projects"]' : '[data-section="about"]'
    );
    active?.classList.add("active");
    active?.setAttribute("aria-current", "location");
    if (demo) {
      header
        .querySelector("#mobileMenu [data-i18n=nav_projects]")
        ?.setAttribute("aria-current", "location");
    }

    document.getElementById("mobileMenuBtn")?.addEventListener("click", toggleMobileMenu);
    document.getElementById("mobileMenu")?.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMobileMenu();
    });
    header.addEventListener("focusout", (e) => {
      if (e.relatedTarget && !header.contains(e.relatedTarget)) closeMobileMenu();
    });
  }
}

function setBackgroundInert(isInert) {
  document.querySelectorAll("body > main, body > footer, #floatingBackToTop").forEach((el) => {
    el.inert = isInert;
  });
}

function updateMobileMenuButton(isOpen) {
  const button = document.getElementById("mobileMenuBtn");
  if (!button) return;
  const isFa = document.documentElement.lang === "fa";
  button.dataset.close = isFa ? "بستن فهرست" : "Close menu";
  button.dataset.open = isFa ? "باز کردن فهرست" : "Open menu";
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", button.dataset[isOpen ? "close" : "open"]);
}

function closeMobileMenu() {
  const menu = document.getElementById("mobileMenu");
  if (!menu) return;
  menu.classList.add("hidden");
  setBackgroundInert(false);
  updateMobileMenuButton(false);
}

function toggleMobileMenu() {
  const menu = document.getElementById("mobileMenu");
  if (!menu) return;
  const isOpen = menu.classList.toggle("hidden") === false;
  setBackgroundInert(isOpen);
  updateMobileMenuButton(isOpen);
}

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const wasOpen = document.getElementById("mobileMenuBtn")?.getAttribute("aria-expanded") === "true";
  closeMobileMenu();
  if (wasOpen) document.getElementById("mobileMenuBtn")?.focus();
});

window.addEventListener(
  "resize",
  () => {
    if (window.innerWidth >= 1280) closeMobileMenu();
  },
  { passive: true }
);

document.addEventListener("click", (e) => {
  const header = document.getElementById("siteHeader");
  const menu = document.getElementById("mobileMenu");
  if (menu && !menu.classList.contains("hidden") && header && !header.contains(e.target)) {
    closeMobileMenu();
  }
});
