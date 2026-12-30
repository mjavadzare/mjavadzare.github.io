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
      <button id="langToggleBtn" type="button" class="shrink-0 h-9 sm:h-10 px-2.5 sm:px-3 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] hover:border-[#408A71] text-xs font-semibold text-[#091413] dark:text-[#B0E4CC] flex items-center gap-1.5 transition-all" aria-label="Switch to Persian"><svg class="svg-icon text-[#408A71] dark:text-[#B0E4CC]" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" focusable="false"><path d="M57.7 193l9.4 16.4c8.3 14.5 21.9 25.2 38 29.8L163 255.7c17.2 4.9 29 20.6 29 38.5v39.9c0 11 6.2 21 16 25.9s16 14.9 16 25.9v39c0 15.6 14.9 26.9 29.9 22.6c16.1-4.6 28.6-17.5 32.7-33.8l2.8-11.2c4.2-16.9 15.2-31.4 30.3-40l8.1-4.6c15-8.5 24.2-24.5 24.2-41.7v-8.3c0-12.7-5.1-24.9-14.1-33.9l-3.9-3.9c-9-9-21.2-14.1-33.9-14.1H257c-11.1 0-22.1-2.9-31.8-8.4l-34.5-19.7c-4.3-2.5-7.6-6.5-9.2-11.2c-3.2-9.6 1.1-20 10.2-24.5l5.9-3c6.6-3.3 14.3-3.9 21.3-1.5l23.2 7.7c8.2 2.7 17.2-.4 21.9-7.5c4.7-7 4.2-16.3-1.2-22.8l-13.6-16.3c-10-12-9.9-29.5 .3-41.3l15.7-18.3c8.8-10.3 10.2-25 3.5-36.7l-2.4-4.2c-3.5-.2-6.9-.3-10.4-.3C163.1 48 84.4 108.9 57.7 193zM464 256c0-36.8-9.6-71.4-26.4-101.5L412 164.8c-15.7 6.3-23.8 23.8-18.5 39.8l16.9 50.7c3.5 10.4 12 18.3 22.6 20.9l29.1 7.3c1.2-9 1.8-18.2 1.8-27.5zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z"/></svg><span id="langToggleText" lang="fa">فارسی</span></button>
      <button aria-label="Dark theme" aria-pressed="true" id="themeToggleBtn" type="button" class="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] hover:border-[#408A71] text-[#091413] dark:text-[#B0E4CC] flex items-center justify-center transition-all"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="moon" fill="currentColor" stroke="none" d="M15 2a10 10 0 1 0 7 16A10.6 10.6 0 0 1 15 2"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/></g></svg></button>
      <a href="${base}Mohammad-Javad-Zare-CV.pdf" download class="hidden sm:inline-flex items-center gap-2 lg:whitespace-nowrap shrink-0 h-9 sm:h-10 px-3.5 lg:px-4 rounded-xl bg-[#408A71] hover:bg-[#285A48] text-white text-xs font-semibold shadow-sm shadow-[#285A48]/25 transition-all"><svg class="svg-icon text-[#B0E4CC]" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" focusable="false"><path d="M0 64C0 28.7 28.7 0 64 0L224 0l0 128c0 17.7 14.3 32 32 32l128 0 0 144-208 0c-35.3 0-64 28.7-64 64l0 144-48 0c-35.3 0-64-28.7-64-64L0 64zm384 64l-128 0L256 0 384 128zM176 352l32 0c30.9 0 56 25.1 56 56s-25.1 56-56 56l-16 0 0 32c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-48 0-80c0-8.8 7.2-16 16-16zm32 80c13.3 0 24-10.7 24-24s-10.7-24-24-24l-16 0 0 48 16 0zm96-80l32 0c26.5 0 48 21.5 48 48l0 64c0 26.5-21.5 48-48 48l-32 0c-8.8 0-16-7.2-16-16l0-128c0-8.8 7.2-16 16-16zm32 128c8.8 0 16-7.2 16-16l0-64c0-8.8-7.2-16-16-16l-16 0 0 96 16 0zm80-112c0-8.8 7.2-16 16-16l48 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-32 0 0 32 32 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-32 0 0 48c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-64 0-64z"/></svg><span data-i18n="nav_cv_btn">Resume (PDF)</span></a>
      <button id="mobileMenuBtn" type="button" aria-expanded="false" aria-controls="mobileMenu" class="xl:hidden shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] text-[#091413] dark:text-[#B0E4CC] flex items-center justify-center transition-all" aria-label="Open Navigation Menu"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="bars" d="M4 6H20 M4 12H20 M4 18H20"/><path class="close" d="M5 5L19 19 M5 19L19 5"/></svg></button></div></div>
    <nav id="mobileMenu" data-i18n-aria-label="primary_nav_label" class="hidden xl:hidden w-full border-t border-[#285A48]/15 dark:border-[#285A48]/45 bg-white/95 dark:bg-[#0d1d1b]/95 glass-surface px-4 pt-3 pb-5 space-y-1 shadow-2xl">
      <a href="${home}#about" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_about">About</a>
      <a href="${home}#research" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_research">Research</a>
      <a href="${home}#projects" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_projects">Projects</a>
      <a href="${home}#skills" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_skills">Skills</a>
      <a href="${home}#education" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_education">Education</a>
      <a href="${home}#certifications" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_certs">Volunteering &amp; Certs</a>
      <a href="${home}#contact" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="nav_contact">Contact</a><div class="pt-3">
      <a href="${base}Mohammad-Javad-Zare-CV.pdf" download class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#408A71] hover:bg-[#285A48] text-white text-xs font-semibold shadow-sm"><svg class="svg-icon text-[#B0E4CC]" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true" focusable="false"><path d="M64 0C28.7 0 0 28.7 0 64V448c0 35.3 28.7 64 64 64H320c35.3 0 64-28.7 64-64V160H256c-17.7 0-32-14.3-32-32V0H64zM256 0V128H384L256 0zM216 232V334.1l31-31c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-72 72c-9.4 9.4-24.6 9.4-33.9 0l-72-72c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l31 31V232c0-13.3 10.7-24 24-24s24 10.7 24 24z"/></svg><span data-i18n="btn_download_cv">Download CV (PDF)</span></a></div>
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
