import { renderIcon } from "../icons.mjs";

const NAV_ITEMS = [
  { id: "about", key: "nav_about" },
  { id: "research", key: "nav_research" },
  { id: "projects", key: "nav_projects" },
  { id: "skills", key: "nav_skills" },
  { id: "education", key: "nav_education" },
  { id: "certifications", key: "nav_certs" },
  { id: "contact", key: "nav_contact" },
];

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Render static, accessible header HTML shared by /, /fa/, /404.html, and /demos/*.html.
 */
export function renderHeader({
  lang = "en",
  dict,
  base = "./",
  home = "",
  altHref = "./fa/",
  isDemo = false,
  activeSection = isDemo ? "projects" : "about",
}) {
  const altLang = lang === "fa" ? "en" : "fa";
  const switchLabel = dict.lang_switch_label;
  const switchAria = dict.lang_switch_aria;
  const mobileOpenLabel = dict.mobile_menu_open;

  const globeIcon = renderIcon("solid:earth-americas", "text-[#408A71] dark:text-[#B0E4CC]");
  const pdfIcon = renderIcon("solid:file-pdf", "text-[#B0E4CC]");
  const downloadIcon = renderIcon("solid:file-arrow-down", "text-[#B0E4CC]");

  const langControl = isDemo
    ? `<button id="langToggleBtn" type="button" class="shrink-0 h-9 sm:h-10 px-2.5 sm:px-3 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] hover:border-[#408A71] text-xs font-semibold text-[#091413] dark:text-[#B0E4CC] flex items-center gap-1.5 transition-all" aria-label="${escapeHtml(switchAria)}">${globeIcon}<span id="langToggleText" lang="${altLang}">${escapeHtml(switchLabel)}</span></button>`
    : `<a id="langToggleBtn" href="${altHref}" hreflang="${altLang}" data-lang-target="${altLang}" class="shrink-0 h-9 sm:h-10 px-2.5 sm:px-3 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] hover:border-[#408A71] text-xs font-semibold text-[#091413] dark:text-[#B0E4CC] flex items-center gap-1.5 transition-all" aria-label="${escapeHtml(switchAria)}">${globeIcon}<span id="langToggleText" lang="${altLang}">${escapeHtml(switchLabel)}</span></a>`;

  const desktopLinks = NAV_ITEMS.map(({ id, key }) => {
    const isActive = activeSection === id;
    const activeCls = isActive ? " active" : "";
    const currentAttr = isActive ? ' aria-current="location"' : "";
    return `      <a href="${home}#${id}" data-section="${id}" class="nav-link${activeCls} lg:whitespace-nowrap shrink-0 px-2 2xl:px-3 py-1.5 rounded-full" data-i18n="${key}"${currentAttr}>${escapeHtml(dict[key])}</a>`;
  }).join("\n");

  const mobileLinks = NAV_ITEMS.map(({ id, key }) => {
    const isActive = activeSection === id;
    const currentAttr = isActive ? ' aria-current="location"' : "";
    return `      <a href="${home}#${id}" data-section="${id}" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#1e4236] dark:text-slate-200 hover:bg-[#e9f5ef] dark:hover:bg-[#102420]" data-i18n="${key}"${currentAttr}>${escapeHtml(dict[key])}</a>`;
  }).join("\n");

  const demoAttr = isDemo ? " data-demo" : "";

  return `<!-- ================= STICKY GLASSMORPHISM HEADER ================= -->
<header id="siteHeader" class="sticky top-0 z-40 w-full border-b border-[#285A48]/15 dark:border-[#285A48]/45 bg-[#f4f9f6]/85 dark:bg-[#091413]/85 glass-surface transition-colors duration-300"${demoAttr}>
  <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-2 sm:gap-3">
    <a href="${home}#top" data-home-link class="flex items-center gap-2.5 sm:gap-3 group focus:outline-none min-w-0 lg:shrink-0 py-1">
      <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#285A48] to-[#408A71] border border-[#B0E4CC]/30 flex items-center justify-center text-[#B0E4CC] font-display font-semibold text-sm sm:text-base shadow-md shadow-[#285A48]/20 group-hover:scale-105 transition-transform shrink-0">MZ</div>
      <div class="flex flex-col justify-center min-w-0">
        <span class="font-display font-semibold text-sm sm:text-base lg:text-[17px] text-[#091413] dark:text-[#f2faf6] truncate lg:whitespace-nowrap leading-snug" data-i18n="nav_name">${escapeHtml(dict.nav_name)}</span>
        <span class="hidden sm:block text-[11px] text-[#285A48] dark:text-[#B0E4CC]/80 font-mono truncate lg:whitespace-nowrap leading-normal" data-i18n="nav_role">${escapeHtml(dict.nav_role)}</span>
      </div>
    </a>
    <nav id="desktopNav" aria-label="${escapeHtml(dict.primary_nav_label)}" data-i18n-aria-label="primary_nav_label" class="hidden xl:flex items-center justify-center gap-0.5 2xl:gap-1.5 text-[13px] font-medium flex-1 min-w-0 px-1">
${desktopLinks}
    </nav>
    <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
      ${langControl}
      <button aria-label="${escapeHtml(dict.theme_label)}" aria-pressed="true" id="themeToggleBtn" type="button" class="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] hover:border-[#408A71] text-[#091413] dark:text-[#B0E4CC] flex items-center justify-center transition-all">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
          <path class="moon" fill="currentColor" stroke="none" d="M15 2a10 10 0 1 0 7 16A10.6 10.6 0 0 1 15 2"/>
          <g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/></g>
        </svg>
      </button>
      <a href="${base}Mohammad-Javad-Zare-CV.pdf" download class="hidden sm:inline-flex items-center gap-2 lg:whitespace-nowrap shrink-0 h-9 sm:h-10 px-3 2xl:px-4 rounded-xl bg-[#408A71] hover:bg-[#285A48] text-white text-xs font-semibold shadow-sm shadow-[#285A48]/25 transition-all">${pdfIcon}<span data-i18n="nav_cv_btn">${escapeHtml(dict.nav_cv_btn)}</span></a>
      <button id="mobileMenuBtn" type="button" aria-expanded="false" aria-controls="mobileMenu" class="xl:hidden shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-[#285A48]/20 dark:border-[#285A48]/60 bg-white dark:bg-[#0d1d1b] text-[#091413] dark:text-[#B0E4CC] flex items-center justify-center transition-all" aria-label="${escapeHtml(mobileOpenLabel)}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
          <path class="bars" d="M4 6H20 M4 12H20 M4 18H20"/>
          <path class="close" d="M5 5L19 19 M5 19L19 5"/>
        </svg>
      </button>
    </div>
  </div>
  <nav id="mobileMenu" aria-label="${escapeHtml(dict.mobile_nav_label)}" data-i18n-aria-label="mobile_nav_label" class="hidden xl:hidden w-full border-t border-[#285A48]/15 dark:border-[#285A48]/45 bg-white/95 dark:bg-[#0d1d1b]/95 glass-surface px-4 pt-3 pb-5 space-y-1 shadow-2xl">
${mobileLinks}
    <div class="pt-3">
      <a href="${base}Mohammad-Javad-Zare-CV.pdf" download class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#408A71] hover:bg-[#285A48] text-white text-xs font-semibold shadow-sm">${downloadIcon}<span data-i18n="btn_download_cv">${escapeHtml(dict.btn_download_cv)}</span></a>
    </div>
  </nav>
</header>`;
}
