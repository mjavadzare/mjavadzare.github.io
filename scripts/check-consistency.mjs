#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const errors = [];
const fail = (msg) => errors.push(msg);

const HTML_FILES = [
  "index.html",
  "fa/index.html",
  "404.html",
  "demos/agents.html",
  "demos/blog.html",
  "demos/fraud.html",
  "demos/medical.html",
  "demos/resolve.html",
];

// 1. Verify EN/FA JSON key parity
const en = JSON.parse(fs.readFileSync("src/content/en.json", "utf8"));
const fa = JSON.parse(fs.readFileSync("src/content/fa.json", "utf8"));
for (const k of Object.keys(en)) {
  if (!(k in fa)) fail(`Missing key in src/content/fa.json: ${k}`);
}
for (const k of Object.keys(fa)) {
  if (!(k in en)) fail(`Missing key in src/content/en.json: ${k}`);
}

// 2. Verify all Tailwind/CSS classes across HTML and JS exist in compiled CSS or custom sheets
const utilitiesCss = fs.readFileSync("assets/css/utilities.css", "utf8");
const customCss = [
  "assets/css/fonts.css",
  "assets/css/main.css",
  "assets/css/navigation.css",
  "demos/demo.css",
]
  .map((p) => fs.readFileSync(p, "utf8"))
  .join("\n");
const customClasses = new Set([...customCss.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]));

const escapeCss = (cls) => {
  const escaped = cls.replace(/([^a-zA-Z0-9_-])/g, "\\$1");
  if (!/^\d/.test(escaped)) return escaped;
  const sep = /^[0-9a-fA-F]/.test(escaped[1] || "") ? " " : "";
  return `\\3${escaped[0]}${sep}${escaped.slice(1)}`;
};
const scanSources = [
  ...HTML_FILES,
  "assets/js/main.js",
  "assets/js/navigation.js",
  "demos/common.js",
];
const seenClasses = new Set();
for (const file of scanSources) {
  const txt = fs.readFileSync(file, "utf8");
  for (const m of txt.matchAll(/class(?:Name)?\s*=\s*"([^"]*)"/g)) {
    for (const c of m[1].trim().split(/\s+/)) {
      if (!c || c.includes("${")) continue;
      seenClasses.add(c);
    }
  }
}
for (const cls of seenClasses) {
  if (customClasses.has(cls)) continue;
  if (!utilitiesCss.includes("." + escapeCss(cls))) {
    fail(`Compiled CSS missing class: ${cls}`);
  }
}

// 3. Per-HTML security, self-hosting, template & local link checks
const FORBIDDEN_CDNS = [
  "fonts.googleapis.com",
  "fonts.gstatic.com",
  "cdn.jsdelivr.net",
  "cdnjs.cloudflare.com",
];

for (const file of HTML_FILES) {
  const html = fs.readFileSync(file, "utf8");
  const dir = path.dirname(file);

  if (html.includes("{{")) fail(`Unresolved template placeholder in ${file}`);
  if (/\sonclick\s*=/i.test(html)) fail(`Inline onclick handler found in ${file}`);
  if (/<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")[^>]*>/i.test(html)) {
    fail(`Inline executable <script> found in ${file}`);
  }
  if (!html.includes('http-equiv="Content-Security-Policy"')) {
    fail(`Missing CSP meta tag in ${file}`);
  }
  for (const host of FORBIDDEN_CDNS) {
    if (html.includes(host)) fail(`External CDN reference (${host}) found in ${file}`);
  }

  // Verify local href/src paths exist on disk
  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const ref = m[1];
    if (
      ref.startsWith("http://") ||
      ref.startsWith("https://") ||
      ref.startsWith("mailto:") ||
      ref.startsWith("tel:") ||
      ref.startsWith("data:") ||
      ref.startsWith("#")
    ) {
      continue;
    }
    const clean = ref.split("#")[0].split("?")[0];
    if (!clean) continue;
    let resolved;
    if (clean.startsWith("/")) {
      resolved = clean.slice(1) || "index.html";
    } else {
      resolved = path.normalize(path.join(dir, clean));
    }
    if (resolved.endsWith("/") || resolved === ".") {
      resolved = path.join(resolved, "index.html");
    }
    if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
      resolved = path.join(resolved, "index.html");
    }
    if (!fs.existsSync(resolved)) {
      fail(`Broken local link in ${file}: "${ref}" -> ${resolved}`);
    }
  }
}

// 4. Validate JSON-LD on EN and FA pages
for (const file of ["index.html", "fa/index.html"]) {
  const html = fs.readFileSync(file, "utf8");
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!m) {
    fail(`Missing JSON-LD in ${file}`);
  } else {
    try {
      const ld = JSON.parse(m[1]);
      if (!Array.isArray(ld["@graph"]) || ld["@graph"].length < 2) {
        fail(`Unexpected JSON-LD @graph structure in ${file}`);
      }
    } catch (e) {
      fail(`Invalid JSON-LD JSON in ${file}: ${e.message}`);
    }
  }
}

// 5. Validate site.webmanifest and sitemap.xml URLs exist locally
try {
  const manifest = JSON.parse(fs.readFileSync("site.webmanifest", "utf8"));
  for (const icon of manifest.icons || []) {
    const p = icon.src.replace(/^\//, "");
    if (!fs.existsSync(p)) fail(`Manifest icon missing on disk: ${icon.src}`);
  }
} catch (e) {
  fail(`Invalid site.webmanifest: ${e.message}`);
}

const sitemap = fs.readFileSync("sitemap.xml", "utf8");
for (const m of sitemap.matchAll(/<loc>https:\/\/mjavadzare\.github\.io([^<]*)<\/loc>/g)) {
  let rel = m[1].replace(/^\//, "");
  if (!rel || rel.endsWith("/")) rel += "index.html";
  if (!fs.existsSync(rel)) fail(`Sitemap URL missing on disk: ${m[1]} -> ${rel}`);
}

// 6. Verify key metrics stay in sync between src/content/en.json and README.md
const enBlob = JSON.stringify(en);
const readme = fs.readFileSync("README.md", "utf8");
const SHARED_METRICS = [
  "35.4%",
  "9.6%",
  "0.898",
  "93.6%",
  "94.7%",
  "99.1%",
  "83.0%",
  "411",
  "96.6%",
  "36%",
  "58%",
  "74th",
  "15.41",
];
for (const metric of SHARED_METRICS) {
  if (!enBlob.includes(metric) && !fs.readFileSync("index.html", "utf8").includes(metric)) {
    fail(`Metric "${metric}" missing from portfolio content`);
  }
  if (!readme.includes(metric)) {
    fail(`Metric "${metric}" missing from README.md`);
  }
}

// 7. Verify bundled open-source font licenses exist for all self-hosted font families
const REQUIRED_FONT_LICENSES = [
  "assets/fonts/licenses/Outfit-OFL.txt",
  "assets/fonts/licenses/PlusJakartaSans-OFL.txt",
  "assets/fonts/licenses/DMMono-OFL.txt",
  "assets/fonts/licenses/Shabnam-OFL.txt",
];
for (const licPath of REQUIRED_FONT_LICENSES) {
  if (!fs.existsSync(licPath)) {
    fail(`Missing font license file: ${licPath}`);
  } else if (!fs.readFileSync(licPath, "utf8").includes("SIL OPEN FONT LICENSE Version 1.1")) {
    fail(`Font license file does not contain SIL OFL 1.1 text: ${licPath}`);
  }
}

if (errors.length) {
  console.error("Consistency checks FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(
  `All consistency checks passed (${HTML_FILES.length} HTML files, ${seenClasses.size} CSS classes, ${SHARED_METRICS.length} synced metrics, ${REQUIRED_FONT_LICENSES.length} font licenses).`
);
