#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { renderHeader } from "../src/templates/header.mjs";

const SITE_URL = "https://mjavadzare.github.io";

const en = JSON.parse(fs.readFileSync("src/content/en.json", "utf8"));
const fa = JSON.parse(fs.readFileSync("src/content/fa.json", "utf8"));

const NAV_LABEL_KEYS = [
  "btn_download_cv",
  "nav_about",
  "nav_research",
  "nav_projects",
  "nav_skills",
  "nav_education",
  "nav_certs",
  "nav_contact",
  "nav_role",
  "nav_cv_btn",
  "nav_name",
  "theme_label",
  "language_to_fa",
  "language_to_en",
  "primary_nav_label",
  "mobile_nav_label",
];

function escapeAttr(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function encodeBareAmpersands(str) {
  return String(str).replace(/&(?!amp;|lt;|gt;|quot;|apos;|nbsp;|#\d+;|#x[0-9a-f]+;)/gi, "&amp;");
}

/**
 * Substitute data-i18n innerHTML and data-i18n-aria-label attributes using a balanced tag walk.
 */
function localizeHtml(html, dict) {
  // 1. Replace data-i18n-aria-label targets
  html = html.replace(
    /<([a-z0-9-]+)\b([^>]*\bdata-i18n-aria-label="([^"]+)"[^>]*)>/gi,
    (full, tag, attrs, key) => {
      const val = dict[key];
      if (!val) throw new Error(`Missing aria-label translation key: ${key}`);
      const escaped = escapeAttr(val);
      let updatedAttrs;
      if (/\baria-label="[^"]*"/i.test(attrs)) {
        updatedAttrs = attrs.replace(/\baria-label="[^"]*"/i, `aria-label="${escaped}"`);
      } else {
        updatedAttrs = `${attrs} aria-label="${escaped}"`;
      }
      return `<${tag}${updatedAttrs}>`;
    }
  );

  // 2. Replace data-i18n inner content (leaf or simple inline HTML like <strong>)
  let out = "";
  let pos = 0;
  const openRe = /<([a-z0-9-]+)\b([^>]*\bdata-i18n="([^"]+)"[^>]*)>/gi;

  while (pos < html.length) {
    openRe.lastIndex = pos;
    const match = openRe.exec(html);
    if (!match) {
      out += html.slice(pos);
      break;
    }

    const [openTag, tagName, , key] = match;
    const val = dict[key];
    if (val === undefined) {
      throw new Error(`Missing data-i18n translation key: ${key}`);
    }

    out += html.slice(pos, match.index);
    const contentStart = match.index + openTag.length;

    // Walk forward to find matching closing </tagName> handling nested tags of same name
    const tagScan = new RegExp(`<(\\/?)${tagName}\\b[^>]*>`, "gi");
    tagScan.lastIndex = contentStart;
    let depth = 1;
    let closeMatch = null;
    while (depth > 0) {
      const next = tagScan.exec(html);
      if (!next) throw new Error(`Unclosed <${tagName} data-i18n="${key}">`);
      if (next[1] === "/") depth -= 1;
      else if (!next[0].endsWith("/>")) depth += 1;
      if (depth === 0) closeMatch = next;
    }

    out += openTag + encodeBareAmpersands(val) + closeMatch[0];
    pos = closeMatch.index + closeMatch[0].length;
  }

  return out;
}

function buildPortfolio(lang, dict, outPath) {
  const isFa = lang === "fa";
  const base = isFa ? "../" : "./";
  const altHref = isFa ? "../" : "./fa/";
  const canonical = isFa ? `${SITE_URL}/fa/` : `${SITE_URL}/`;
  const dir = isFa ? "rtl" : "ltr";

  const fontPreloads = isFa
    ? [
        `<link rel="preload" href="${base}assets/fonts/shabnam-400.woff2" as="font" type="font/woff2" crossorigin />`,
        `<link rel="preload" href="${base}assets/fonts/shabnam-700.woff2" as="font" type="font/woff2" crossorigin />`,
        `<link rel="preload" href="${base}assets/fonts/plus-jakarta-sans-latin-var.woff2" as="font" type="font/woff2" crossorigin />`,
      ].join("\n\t\t")
    : [
        `<link rel="preload" href="${base}assets/fonts/plus-jakarta-sans-latin-var.woff2" as="font" type="font/woff2" crossorigin />`,
        `<link rel="preload" href="${base}assets/fonts/outfit-latin-var.woff2" as="font" type="font/woff2" crossorigin />`,
      ].join("\n\t\t");

  const hreflangLinks = [
    `<link rel="alternate" hreflang="en" href="${SITE_URL}/" />`,
    `<link rel="alternate" hreflang="fa" href="${SITE_URL}/fa/" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
  ].join("\n\t\t");

  const headerHtml = renderHeader({
    lang,
    dict,
    base,
    home: "",
    altHref,
    isDemo: false,
    activeSection: "about",
  });

  let template = fs.readFileSync("src/templates/portfolio.html", "utf8");
  const replacements = {
    "{{LANG}}": lang,
    "{{DIR}}": dir,
    "{{BASE}}": base,
    "{{META_TITLE}}": escapeAttr(dict.meta_title),
    "{{META_DESCRIPTION}}": escapeAttr(dict.meta_description),
    "{{CANONICAL}}": canonical,
    "{{OG_TITLE}}": escapeAttr(dict.meta_title),
    "{{OG_DESCRIPTION}}": escapeAttr(dict.og_description),
    "{{OG_SITE_NAME}}": escapeAttr(dict.og_site_name),
    "{{OG_LOCALE}}": dict.og_locale,
    "{{OG_LOCALE_ALT}}": dict.og_locale_alt,
    "{{HREFLANG_LINKS}}": hreflangLinks,
    "{{FONT_PRELOADS}}": fontPreloads,
    "{{SITE_HEADER}}": headerHtml,
  };

  for (const [token, value] of Object.entries(replacements)) {
    template = template.replaceAll(token, value);
  }

  let rendered = localizeHtml(template, dict);

  // Pre-localize static filter counts for FA so first paint has Persian digits
  if (isFa) {
    rendered = rendered.replace(
      /(<span\b[^>]*\bclass="filter-count[^"]*"[^>]*>)(\d+)(<\/span>)/g,
      (_, open, num, close) => `${open}${Number(num).toLocaleString("fa-IR")}${close}`
    );
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, rendered, "utf8");
  console.log(`Built ${outPath} (${rendered.length} bytes)`);
}

function buildNavLabelsJs() {
  const map = {};
  for (const key of NAV_LABEL_KEYS) {
    if (!(key in en) || !(key in fa)) {
      throw new Error(`Missing nav label key in content JSON: ${key}`);
    }
    map[key] = [en[key], fa[key]];
  }
  const content =
    `"use strict";\n// Generated from src/content/en.json and src/content/fa.json by scripts/build.mjs\n` +
    `window.MJZ_NAV_LABELS = ${JSON.stringify(map, null, 2)};\n`;
  fs.writeFileSync("assets/js/nav-labels.js", content, "utf8");
  console.log(`Built assets/js/nav-labels.js (${content.length} bytes)`);
}

const FAVICON_SVG_HREF =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='24' fill='%23285A48'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='bold' font-size='42' fill='%23B0E4CC'>MZ</text></svg>";

const DEMO_META = {
  agents: {
    title: "AI agent efficiency | Mohammad Javad Zare",
    description:
      "Estimate model calls for a workload using the rounded results of 180,000 simulated requests across three domains.",
  },
  blog: {
    title: "Blog publishing workflow | Mohammad Javad Zare",
    description:
      "Draft a post, preview it and process a queued background job. This browser simulation keeps posts in memory until you reload the page.",
  },
  fraud: {
    title: "Credit card fraud detection | Mohammad Javad Zare",
    description:
      "Compare two classifiers on 56,962 test transactions, including 98 fraudulent transactions. Try different costs for missed fraud and false alarms.",
  },
  medical: {
    title: "Diabetic retinopathy grading | Mohammad Javad Zare",
    description:
      "Explore ResNet-50 predictions on 733 test images. Compare five severity grades or group the results by referral status.",
  },
  resolve: {
    title: "Resolve | Mohammad Javad Zare",
    description:
      "Investigate a failed CSV upload, inspect the suggested repair and decide whether to retry. This local simulation uses sample orders only.",
  },
};

function syncDemoHeaders() {
  const demoHeader = renderHeader({
    lang: "en",
    dict: en,
    base: "../",
    home: "../",
    altHref: "../fa/",
    isDemo: true,
    activeSection: "projects",
  });

  for (const [name, meta] of Object.entries(DEMO_META)) {
    const filePath = path.join("demos", `${name}.html`);
    let html = fs.readFileSync(filePath, "utf8");
    const canonical = `${SITE_URL}/demos/${name}.html`;

    // Build canonical, Open Graph, Twitter Card, and icon block cleanly (idempotent)
    const seoBlock = [
      "  <!-- SEO_START -->",
      '  <meta name="theme-color" content="#091413">',
      `  <link rel="canonical" href="${canonical}">`,
      `  <meta property="og:title" content="${escapeAttr(meta.title)}">`,
      `  <meta property="og:description" content="${escapeAttr(meta.description)}">`,
      `  <meta property="og:url" content="${canonical}">`,
      '  <meta property="og:type" content="website">',
      `  <meta property="og:site_name" content="${escapeAttr(en.og_site_name)}">`,
      `  <meta property="og:image" content="${SITE_URL}/assets/images/og-cover.png">`,
      '  <meta property="og:image:width" content="1200">',
      '  <meta property="og:image:height" content="630">',
      '  <meta name="twitter:card" content="summary_large_image">',
      `  <meta name="twitter:title" content="${escapeAttr(meta.title)}">`,
      `  <meta name="twitter:description" content="${escapeAttr(meta.description)}">`,
      `  <meta name="twitter:image" content="${SITE_URL}/assets/images/og-cover.png">`,
      `  <link rel="icon" type="image/svg+xml" href="${FAVICON_SVG_HREF}">`,
      '  <link rel="apple-touch-icon" sizes="180x180" href="../assets/images/apple-touch-icon.png">',
      '  <link rel="manifest" href="../site.webmanifest">',
      "  <!-- SEO_END -->",
    ].join("\n");

    if (/  <!-- SEO_START -->[\s\S]*?<!-- SEO_END -->/.test(html)) {
      html = html.replace(/  <!-- SEO_START -->[\s\S]*?<!-- SEO_END -->/, seoBlock);
    } else {
      html = html.replace(/(<meta name="description" content="[^"]*">)/, `$1\n${seoBlock}`);
    }

    // Remove any body-level navigation.js script tag so deferred head order is authoritative
    html = html.replace(
      /\s*<script(?:\s+defer)?\s+src="\.\.\/assets\/js\/navigation\.js"><\/script>/g,
      ""
    );

    // Ensure navigation.js and nav-labels.js load in order before common.js
    html = html.replace(/\s*<script defer src="\.\.\/assets\/js\/nav-labels\.js"><\/script>/g, "");
    html = html.replace(
      '<script defer src="common.js"></script>',
      '<script defer src="../assets/js/navigation.js"></script>\n  <script defer src="../assets/js/nav-labels.js"></script>\n  <script defer src="common.js"></script>'
    );

    // Replace existing <header id="siteHeader">...</header> (and optional comment before it) with static header
    const headerPattern =
      /(?:<!-- =+ STICKY GLASSMORPHISM HEADER =+ -->\s*)?<header\b[^>]*id="siteHeader"[\s\S]*?<\/header>/;
    if (!headerPattern.test(html)) {
      throw new Error(`Could not find #siteHeader in ${filePath}`);
    }
    html = html.replace(headerPattern, demoHeader);

    fs.writeFileSync(filePath, html, "utf8");
    console.log(`Synced SEO & static header in ${filePath}`);
  }
}

function buildNotFoundPage() {
  const headerHtml = renderHeader({
    lang: "en",
    dict: en,
    base: "/",
    home: "/",
    altHref: "/fa/",
    isDemo: false,
    activeSection: "",
  });

  const html = `<!DOCTYPE html>
<html lang="en" dir="ltr" class="dark max-w-full">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>404 — Page Not Found | Mohammad Javad Zare</title>
  <meta name="description" content="The requested page could not be found on mjavadzare.github.io." />
  <meta name="robots" content="noindex" />
  <meta name="color-scheme" content="dark light" />
  <meta name="theme-color" content="#091413" />
  <link rel="icon" type="image/svg+xml" href="${FAVICON_SVG_HREF}" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <script src="/assets/js/theme-init.js"></script>
  <link rel="stylesheet" href="/assets/css/fonts.css" />
  <link rel="stylesheet" href="/assets/css/utilities.css" />
  <link rel="stylesheet" href="/assets/css/navigation.css" />
  <link rel="stylesheet" href="/assets/css/main.css" />
  <script defer src="/assets/js/navigation.js"></script>
  <script defer src="/assets/js/main.js"></script>
</head>
<body class="min-h-screen flex flex-col w-full max-w-full transition-colors duration-300 relative">
  <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
    <div class="absolute inset-0 bg-dot-matrix opacity-70"></div>
    <div class="contours"></div>
  </div>
  ${headerHtml}
  <main class="relative z-10 flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 flex items-center justify-center">
    <section class="lab-card corner-brackets w-full rounded-3xl p-8 sm:p-12 text-center space-y-6">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e9f5ef] dark:bg-[#102420] border border-[#408A71]/35 font-mono text-xs font-semibold text-[#285A48] dark:text-[#B0E4CC]">
        HTTP 404 · NOT FOUND
      </div>
      <div class="space-y-3">
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-[#091413] dark:text-white">
          Page not found
        </h1>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
          The page you are looking for does not exist or has moved. You can return to the English or Persian portfolio, or browse the interactive demos.
        </p>
      </div>
      <div dir="rtl" lang="fa" class="pt-4 border-t border-[#285A48]/15 dark:border-[#285A48]/45 space-y-2">
        <h2 class="text-xl sm:text-2xl font-bold text-[#091413] dark:text-white">
          صفحهٔ مورد نظر پیدا نشد
        </h2>
        <p class="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
          نشانی واردشده وجود ندارد یا جابه‌جا شده است. می‌توانید به صفحهٔ اصلی انگلیسی یا فارسی بازگردید.
        </p>
      </div>
      <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
        <a href="/" class="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#28634e] hover:bg-[#1c493b] text-white text-sm font-semibold transition-colors">
          Home (English)
        </a>
        <a href="/fa/" hreflang="fa" lang="fa" class="inline-flex items-center justify-center px-5 py-3 rounded-xl lab-card hover:bg-[#e9f5ef] dark:hover:bg-[#102420] text-[#091413] dark:text-[#B0E4CC] text-sm font-semibold transition-colors">
          صفحهٔ اصلی (فارسی)
        </a>
        <a href="/#projects" class="inline-flex items-center justify-center px-5 py-3 rounded-xl lab-card hover:bg-[#e9f5ef] dark:hover:bg-[#102420] text-[#091413] dark:text-[#B0E4CC] text-sm font-semibold transition-colors">
          Projects &amp; Demos
        </a>
      </div>
    </section>
  </main>
  <footer class="relative z-10 w-full border-t border-[#285A48]/15 dark:border-[#285A48]/45 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
    © 2026 Mohammad Javad Zare
  </footer>
</body>
</html>
`;

  fs.writeFileSync("404.html", html, "utf8");
  console.log(`Built 404.html (${html.length} bytes)`);
}

buildNavLabelsJs();
buildPortfolio("en", en, "index.html");
buildPortfolio("fa", fa, "fa/index.html");
syncDemoHeaders();
buildNotFoundPage();
