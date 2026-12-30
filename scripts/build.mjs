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
];

function escapeAttr(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Substitute data-i18n innerHTML and data-i18n-aria-label attributes using a balanced tag walk.
 */
function localizeHtml(html, dict) {
  // 1. Replace data-i18n-aria-label targets
  html = html.replace(/<([a-z0-9-]+)\b([^>]*\bdata-i18n-aria-label="([^"]+)"[^>]*)>/gi, (full, tag, attrs, key) => {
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
  });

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

    out += openTag + val + closeMatch[0];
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

  const demoNames = ["agents", "blog", "fraud", "medical", "resolve"];
  for (const name of demoNames) {
    const filePath = path.join("demos", `${name}.html`);
    let html = fs.readFileSync(filePath, "utf8");

    // Remove any body-level navigation.js script tag so deferred head order is authoritative
    html = html.replace(/\s*<script(?:\s+defer)?\s+src="\.\.\/assets\/js\/navigation\.js"><\/script>/g, "");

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
    console.log(`Synced static header in ${filePath}`);
  }
}

buildNavLabelsJs();
buildPortfolio("en", en, "index.html");
buildPortfolio("fa", fa, "fa/index.html");
syncDemoHeaders();
