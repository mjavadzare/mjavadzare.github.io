"use strict";
// Shared navigation interaction for /, /fa/, /404.html, and /demos/*.html.
// The header markup itself is statically pre-rendered so navigation works without JS.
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

function initHeaderNavigation() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  document.getElementById("mobileMenuBtn")?.addEventListener("click", toggleMobileMenu);
  document.getElementById("mobileMenu")?.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMobileMenu();
  });
  header.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) closeMobileMenu();
  });

  // Preserve current section hash and tab preference when switching between / and /fa/.
  const langLink = document.querySelector("a#langToggleBtn[data-lang-target]");
  if (langLink) {
    langLink.addEventListener("click", () => {
      const targetLang = langLink.getAttribute("data-lang-target");
      saveTabLanguage(targetLang);
      if (window.location.hash) {
        const baseHref = langLink.getAttribute("href").split("#")[0];
        langLink.setAttribute("href", baseHref + window.location.hash);
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", initHeaderNavigation, { once: true });

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const wasOpen =
    document.getElementById("mobileMenuBtn")?.getAttribute("aria-expanded") === "true";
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
