#!/usr/bin/env node
/**
 * SAHAJ KIT — end-to-end QA sweep (Playwright, Chromium).
 *
 *   npm run qa
 *
 * Environment:
 *   QA_BASE_URL       base URL to test            (default http://localhost:3100)
 *   QA_OUT            output directory            (default ./qa-output)
 *   QA_ROUTES         comma list to limit routes  (default: all page routes)
 *   QA_CONCURRENCY    parallel pages              (default 3)
 *   QA_SCREENSHOTS    "0" disables screenshots    (default on)
 *   QA_CONTACT_SUBMIT "0" skips the valid contact submission (use against a
 *                     deployment whose contact integration is live, so no real
 *                     message is sent)            (default on)
 *   QA_TIMEOUT        navigation timeout in ms    (default 90000)
 *
 * Writes <QA_OUT>/report.json and full-page screenshots (1440 + 390) to
 * <QA_OUT>/screenshots. Exits 1 when any hard failure is found; heading-level
 * skips and similar advisories are reported as warnings only.
 */

import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const BASE_URL = (process.env.QA_BASE_URL || "http://localhost:3100").replace(/\/+$/, "");
const ORIGIN = new URL(BASE_URL).origin;
const OUT_DIR = path.resolve(process.env.QA_OUT || "qa-output");
const SHOT_DIR = path.join(OUT_DIR, "screenshots");
const CONCURRENCY = Math.max(1, Number(process.env.QA_CONCURRENCY) || 3);
const SCREENSHOTS = process.env.QA_SCREENSHOTS !== "0";
const CONTACT_SUBMIT = process.env.QA_CONTACT_SUBMIT !== "0";
const NAV_TIMEOUT = Number(process.env.QA_TIMEOUT) || 90_000;

const PAGE_ROUTES = [
  "/",
  "/about",
  "/products",
  "/how-it-works",
  "/impact",
  "/research",
  "/partnerships",
  "/contact",
  "/safety",
];
const NOT_FOUND_ROUTE = "/this-page-does-not-exist";
const ASSET_ROUTES = [
  { path: "/sitemap.xml", type: /xml/ },
  { path: "/robots.txt", type: /text\/plain/ },
  { path: "/manifest.webmanifest", type: /json/ },
  { path: "/opengraph-image", type: /^image\// },
  { path: "/twitter-image", type: /^image\// },
];

const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1024", width: 1024, height: 768 },
  { name: "768", width: 768, height: 1024 },
  { name: "390", width: 390, height: 844, mobile: true },
];
const SCREENSHOT_VIEWPORTS = new Set(["1440", "390"]);

const PRIMARY_NAV = ["/", "/about", "/products", "/how-it-works", "/impact", "/research", "/contact"];
const PILOT_CTA_TEXT = "Join Our Pilot";

/** Dev-only noise that is not a defect of the site itself. */
const BENIGN_CONSOLE = [
  /Download the React DevTools/i,
  /React DevTools/i,
  /\[HMR\]/i,
  /\[Fast Refresh\]/i,
  /webpack-hmr|turbopack-hmr|__nextjs/i,
  /hot-update/i,
];
/** Errors that only arise from dev-server HMR races; reported as warnings, not failures. */
const DEV_RACE = [/Router action dispatched before initialization/i];
const BENIGN_URL = [/\/_next\/webpack-hmr/, /\/__nextjs/, /hot-update/, /\/_next\/static\/.*\.map$/];

const requestedRoutes = process.env.QA_ROUTES
  ? process.env.QA_ROUTES.split(",").map((s) => s.trim()).filter(Boolean)
  : null;
const routes = requestedRoutes
  ? [...PAGE_ROUTES, NOT_FOUND_ROUTE].filter((r) => requestedRoutes.includes(r))
  : [...PAGE_ROUTES, NOT_FOUND_ROUTE];

// ---------------------------------------------------------------------------
// Playwright loading (local install first, then the global npm root)
// ---------------------------------------------------------------------------

async function loadPlaywright() {
  try {
    const mod = await import("playwright");
    return mod.chromium ? mod : mod.default;
  } catch {
    /* fall through */
  }
  const root = execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  const require = createRequire(path.join(root, "noop.js"));
  try {
    return require("playwright");
  } catch {
    return require(path.join(root, "playwright"));
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (route) => (route === "/" ? "home" : route.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "-"));
const isBenignText = (t) => BENIGN_CONSOLE.some((re) => re.test(t));
const isBenignUrl = (u) => BENIGN_URL.some((re) => re.test(u));
const sameOrigin = (u) => {
  try {
    return new URL(u).origin === ORIGIN;
  } catch {
    return false;
  }
};

async function pool(items, size, fn) {
  const results = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i], i);
    }
  });
  await Promise.all(workers);
  return results;
}

/** One result bucket per (route, viewport) or per named check. */
function bucket(route, viewport) {
  return { route, viewport, status: null, errors: [], warnings: [], info: [] };
}

async function gotoSettled(page, url) {
  const response = await page.goto(url, { waitUntil: "load", timeout: NAV_TIMEOUT });
  await page.waitForLoadState("networkidle", { timeout: 8_000 }).catch(() => {});
  return response;
}

/** Scroll down in steps so whileInView / IntersectionObserver reveals fire, then return to top. */
async function progressiveScroll(page) {
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const step = Math.max(200, Math.floor(window.innerHeight * 0.6));
    let y = 0;
    for (let i = 0; i < 200; i++) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (y >= max) break;
      y = Math.min(y + step, max);
      window.scrollTo(0, y);
      await wait(110);
    }
    await wait(350);
    window.scrollTo(0, 0);
    await wait(350);
  });
  // Lazy images that started loading during the scroll get a chance to finish.
  await page
    .waitForFunction(() => Array.from(document.images).every((img) => img.complete), null, { timeout: 8_000 })
    .catch(() => {});
}

// ---------------------------------------------------------------------------
// In-page audit (runs in the browser)
// ---------------------------------------------------------------------------

function auditInPage() {
  const vw = window.innerWidth;
  const describe = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += `#${el.id}`;
    const cls = typeof el.className === "string" ? el.className : el.getAttribute("class") || "";
    const parts = cls.split(/\s+/).filter(Boolean).slice(0, 4);
    if (parts.length) s += "." + parts.join(".");
    const text = (el.innerText || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 50);
    return text ? `${s} "${text}"` : s;
  };
  const isRendered = (el) => {
    const cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden" && el.getClientRects().length > 0;
  };
  const inAriaHidden = (el) => !!el.closest('[aria-hidden="true"], [inert]');

  const textOf = (el) => (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
  const accessibleName = (el) => {
    const labelledby = el.getAttribute("aria-labelledby");
    if (labelledby) {
      const t = labelledby
        .split(/\s+/)
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .map((n) => textOf(n))
        .join(" ")
        .trim();
      if (t) return t;
    }
    const label = el.getAttribute("aria-label");
    if (label && label.trim()) return label.trim();
    // Visible text, ignoring aria-hidden descendants.
    const clone = el.cloneNode(true);
    clone.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    const t = (clone.textContent || "").replace(/\s+/g, " ").trim();
    if (t) return t;
    const imgAlt = Array.from(el.querySelectorAll("img[alt]"))
      .map((i) => i.getAttribute("alt").trim())
      .filter(Boolean)
      .join(" ");
    if (imgAlt) return imgAlt;
    const svgTitle = el.querySelector("svg title");
    if (svgTitle && svgTitle.textContent.trim()) return svgTitle.textContent.trim();
    const svgLabel = el.querySelector("svg[aria-label]");
    if (svgLabel) return svgLabel.getAttribute("aria-label").trim();
    if (el.tagName === "INPUT" && el.value) return el.value;
    if (el.id) {
      const lbl = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
      if (lbl && textOf(lbl)) return textOf(lbl);
    }
    const title = el.getAttribute("title");
    if (title && title.trim()) return title.trim();
    return "";
  };

  // --- Horizontal overflow ---------------------------------------------------
  const scrollWidth = document.documentElement.scrollWidth;
  const overflow = scrollWidth > vw + 1;
  let offenders = [];
  if (overflow) {
    const clipped = (el) => {
      for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (cs.overflowX !== "visible") return true;
        if (cs.position === "fixed") return true;
      }
      return false;
    };
    const all = Array.from(document.body.querySelectorAll("*"));
    const hits = [];
    for (const el of all) {
      if (el.closest("svg") && el.tagName.toLowerCase() !== "svg") continue;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.position === "fixed") continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const excessRight = r.right - vw;
      const excessLeft = -r.left;
      if (excessRight <= 1 && excessLeft <= 1) continue;
      if (clipped(el)) continue;
      hits.push({ el, excess: Math.round(Math.max(excessRight, excessLeft)), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) });
    }
    const hitSet = new Set(hits.map((h) => h.el));
    // Leaf-most offenders are usually the actual culprits.
    const leaves = hits.filter((h) => !Array.from(h.el.querySelectorAll("*")).some((d) => hitSet.has(d)));
    offenders = leaves
      .sort((a, b) => b.excess - a.excess)
      .slice(0, 8)
      .map((h) => ({ element: describe(h.el), left: h.left, right: h.right, width: h.width, excess: h.excess }));
  }

  // --- Images ------------------------------------------------------------------
  const images = Array.from(document.images);
  const brokenImages = images
    .filter((img) => img.complete && img.naturalWidth === 0 && (img.currentSrc || img.src))
    .map((img) => img.currentSrc || img.src);
  const pendingImages = images.filter((img) => !img.complete).map((img) => img.currentSrc || img.src);
  const imagesWithoutAlt = images.filter((img) => !img.hasAttribute("alt")).map((img) => describe(img) + ` src=${img.getAttribute("src")}`);
  const svgImgsUnlabelled = Array.from(document.querySelectorAll('svg[role="img"]'))
    .filter((s) => !inAriaHidden(s) && !accessibleName(s))
    .map(describe);

  // --- Headings ----------------------------------------------------------------
  const h1s = Array.from(document.querySelectorAll("h1"));
  const h1Texts = h1s.map((h) => textOf(h).slice(0, 80));
  const h1Visible = h1s.some(isRendered);
  const headings = Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6")).filter((h) => !inAriaHidden(h));
  const headingSkips = [];
  let prev = 0;
  for (const h of headings) {
    const level = Number(h.tagName[1]);
    if (prev && level > prev + 1) headingSkips.push(`h${prev} → h${level} at "${textOf(h).slice(0, 60)}"`);
    prev = level;
  }

  // --- Links / buttons -----------------------------------------------------------
  const links = Array.from(document.querySelectorAll("a[href]"));
  const emptyLinks = links
    .filter((a) => !inAriaHidden(a) && a.getAttribute("tabindex") !== "-1" && !accessibleName(a))
    .map((a) => describe(a) + ` href=${a.getAttribute("href")}`);
  const buttons = Array.from(document.querySelectorAll('button, [role="button"], input[type="submit"], input[type="button"]'));
  const unnamedButtons = buttons.filter((b) => !inAriaHidden(b) && !accessibleName(b)).map(describe);
  const internalLinks = Array.from(
    new Set(
      links
        .map((a) => a.getAttribute("href"))
        .filter((h) => h && h.startsWith("/") && !h.startsWith("//")),
    ),
  );
  // Same-page hash links (#id) must resolve on this page.
  const missingHashTargets = Array.from(
    new Set(links.map((a) => a.getAttribute("href")).filter((h) => h && /^#.+/.test(h))),
  ).filter((h) => !document.getElementById(decodeURIComponent(h.slice(1))));

  // --- Duplicate ids -----------------------------------------------------------
  const counts = new Map();
  for (const el of document.querySelectorAll("[id]")) counts.set(el.id, (counts.get(el.id) || 0) + 1);
  const duplicateIds = Array.from(counts.entries())
    .filter(([id, n]) => id && n > 1)
    .map(([id, n]) => `${id} ×${n}`);

  return {
    title: document.title,
    lang: document.documentElement.lang,
    scrollWidth,
    innerWidth: vw,
    overflow,
    offenders,
    brokenImages,
    pendingImages,
    imagesWithoutAlt,
    svgImgsUnlabelled,
    h1Count: h1s.length,
    h1Texts,
    h1Visible,
    headingSkips,
    emptyLinks,
    unnamedButtons,
    internalLinks,
    missingHashTargets,
    duplicateIds,
    ids: Array.from(counts.keys()),
  };
}

// ---------------------------------------------------------------------------
// Event capture
// ---------------------------------------------------------------------------

/** Compact a console error; keep the useful diff lines of React hydration errors. */
function formatConsole(text) {
  const firstLine = text.split("\n")[0].trim();
  if (/hydrat/i.test(text)) {
    const diff = text
      .split("\n")
      .filter((l) => /^\s*[+-]\s/.test(l))
      .slice(0, 10)
      .map((l) => l.trim());
    return [firstLine.slice(0, 200), ...diff].join(" | ");
  }
  return text.replace(/\s+/g, " ").slice(0, 400);
}

function captureEvents(page, { ignoreUrl = () => false } = {}) {
  const ev = { consoleErrors: [], pageErrors: [], failedRequests: [], warnings: [] };
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (isBenignText(text)) return;
    const loc = msg.location()?.url || "";
    // Same-origin "Failed to load resource" duplicates the network capture below.
    if (/Failed to load resource/i.test(text) && (sameOrigin(loc) || !loc)) return;
    if (DEV_RACE.some((re) => re.test(text))) return void ev.warnings.push(`dev-only: ${text.split("\n")[0]}`);
    ev.consoleErrors.push(formatConsole(text) + (loc && !sameOrigin(loc) ? ` (${loc})` : ""));
  });
  page.on("pageerror", (err) => {
    const text = `${err.name || "Error"}: ${err.message}`;
    if (isBenignText(text)) return;
    if (DEV_RACE.some((re) => re.test(text))) return void ev.warnings.push(`dev-only (HMR race): ${text.split("\n")[0]}`);
    ev.pageErrors.push(text.replace(/\s+/g, " ").slice(0, 400));
  });
  page.on("response", (res) => {
    const url = res.url();
    if (!sameOrigin(url) || isBenignUrl(url)) return;
    const status = res.status();
    if (status < 400) return;
    // The main document's status is asserted separately.
    if (res.request().isNavigationRequest() && res.request().frame() === page.mainFrame()) return;
    if (ignoreUrl(url, status)) return;
    ev.failedRequests.push(`${status} ${res.request().method()} ${url.replace(ORIGIN, "")}`);
  });
  page.on("requestfailed", (req) => {
    const url = req.url();
    if (!sameOrigin(url) || isBenignUrl(url)) return;
    const err = req.failure()?.errorText || "failed";
    if (/ERR_ABORTED|NS_BINDING_ABORTED/i.test(err)) return; // cancelled prefetches / navigations
    ev.failedRequests.push(`${err} ${req.method()} ${url.replace(ORIGIN, "")}`);
  });
  return ev;
}

function mergeEvents(b, ev) {
  const uniq = (xs) => [...new Set(xs)];
  for (const e of uniq(ev.pageErrors)) b.errors.push(`page error: ${e}`);
  for (const e of uniq(ev.consoleErrors)) b.errors.push(`console error: ${e}`);
  for (const e of uniq(ev.failedRequests)) b.errors.push(`network: ${e}`);
  for (const w of uniq(ev.warnings)) b.warnings.push(w);
}

/** Wait until React has hydrated the element(s) matching selector (React attaches __reactProps$ keys). */
async function waitForHydration(page, selector, timeout = 15_000) {
  return page
    .waitForFunction(
      (sel) => {
        const el = document.querySelector(sel);
        return !!el && Object.keys(el).some((k) => k.startsWith("__reactProps") || k.startsWith("__reactFiber"));
      },
      selector,
      { timeout, polling: 100 },
    )
    .then(() => true, () => false);
}

// ---------------------------------------------------------------------------
// Per-route, per-viewport page audit
// ---------------------------------------------------------------------------

async function auditPage(browser, route, vp, collected) {
  const first = await auditPageOnce(browser, route, vp, collected);
  // A dev-server HMR reload mid-audit destroys the execution context; retry once.
  if (first.errors.some((e) => /Execution context was destroyed|Target page, context or browser has been closed|net::ERR_/i.test(e))) {
    await sleep(1500);
    const second = await auditPageOnce(browser, route, vp, collected);
    second.info.push("retried once after the page navigated/reloaded during the first attempt");
    return second;
  }
  return first;
}

async function auditPageOnce(browser, route, vp, collected) {
  const expected = route === NOT_FOUND_ROUTE ? 404 : 200;
  const b = bucket(route, `${vp.width}x${vp.height}`);
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: !!vp.mobile,
    hasTouch: !!vp.mobile,
  });
  const page = await context.newPage();
  let docStatus = null;
  // When the document itself is not 200, the router's RSC refetches of the same path are the same defect.
  const ev = captureEvents(page, {
    ignoreUrl: (url) => docStatus !== 200 && new URL(url).pathname === route,
  });
  try {
    const res = await gotoSettled(page, BASE_URL + route);
    docStatus = res ? res.status() : null;
    b.status = res ? res.status() : null;
    if (b.status !== expected) b.errors.push(`HTTP status ${b.status} (expected ${expected})`);

    await progressiveScroll(page);
    const a = await page.evaluate(auditInPage);
    b.title = a.title;

    if (!a.lang) b.warnings.push("<html> has no lang attribute");
    if (a.overflow) {
      b.errors.push(
        `horizontal overflow: scrollWidth ${a.scrollWidth}px > viewport ${a.innerWidth}px` +
          (a.offenders.length ? "" : " (no unclipped offending element found — check html/body overflow)"),
      );
      for (const o of a.offenders) b.errors.push(`  overflow offender (+${o.excess}px, x ${o.left}→${o.right}): ${o.element}`);
    }
    for (const src of a.brokenImages) {
      // SVGs without intrinsic size report naturalWidth 0; confirm by fetching.
      const ok = await page
        .evaluate(async (u) => {
          try {
            const r = await fetch(u);
            return r.ok && /svg/.test(r.headers.get("content-type") || "");
          } catch {
            return false;
          }
        }, src)
        .catch(() => false);
      if (!ok) b.errors.push(`broken image: ${src.replace(ORIGIN, "")}`);
    }
    for (const src of a.pendingImages) b.warnings.push(`image still loading after scroll: ${src.replace(ORIGIN, "")}`);
    if (a.h1Count === 0) b.errors.push("no <h1> on the page");
    else if (a.h1Count > 1) b.errors.push(`${a.h1Count} <h1> elements: ${a.h1Texts.map((t) => `"${t}"`).join(", ")}`);
    else if (!a.h1Visible) b.errors.push(`the <h1> is not visible: "${a.h1Texts[0]}"`);
    for (const s of a.headingSkips) b.warnings.push(`heading level skip: ${s}`);
    for (const s of a.imagesWithoutAlt) b.errors.push(`img without alt attribute: ${s}`);
    for (const s of a.svgImgsUnlabelled) b.errors.push(`svg[role=img] without accessible name: ${s}`);
    for (const s of a.emptyLinks) b.errors.push(`link with empty accessible name: ${s}`);
    for (const s of a.unnamedButtons) b.errors.push(`button without accessible name: ${s}`);
    for (const s of a.duplicateIds) b.errors.push(`duplicate id: ${s}`);
    for (const s of a.missingHashTargets) b.errors.push(`same-page anchor target missing: ${s}`);

    for (const href of a.internalLinks) {
      if (!collected.links.has(href)) collected.links.set(href, new Set());
      collected.links.get(href).add(route);
    }
    if (vp.name === "1440") collected.ids.set(route, new Set(a.ids));

    if (SCREENSHOTS && SCREENSHOT_VIEWPORTS.has(vp.name)) {
      const file = path.join(SHOT_DIR, `${slug(route)}-${vp.width}.png`);
      await page.screenshot({ path: file, fullPage: true, animations: "disabled", timeout: 60_000 }).catch((e) => {
        b.warnings.push(`screenshot failed: ${e.message.split("\n")[0]}`);
      });
      b.screenshot = path.relative(process.cwd(), file);
    }
    await sleep(150); // let late errors surface
  } catch (e) {
    b.errors.push(`audit crashed: ${e.message.split("\n")[0]}`);
  } finally {
    mergeEvents(b, ev);
    await context.close().catch(() => {});
  }
  return b;
}

// ---------------------------------------------------------------------------
// Non-HTML routes (sitemap, robots, manifest, OG images)
// ---------------------------------------------------------------------------

async function auditAssets(request) {
  const out = [];
  for (const asset of ASSET_ROUTES) {
    const b = bucket(asset.path, "http");
    try {
      const res = await request.get(BASE_URL + asset.path, { timeout: NAV_TIMEOUT, maxRedirects: 0 });
      b.status = res.status();
      const type = res.headers()["content-type"] || "";
      if (b.status !== 200) b.errors.push(`HTTP status ${b.status} (expected 200)`);
      else if (!asset.type.test(type)) b.warnings.push(`unexpected content-type "${type}"`);
      if (b.status === 200 && asset.path === "/manifest.webmanifest") {
        try {
          const m = await res.json();
          if (!m.name) b.warnings.push("manifest has no name");
          if (!Array.isArray(m.icons) || !m.icons.length) b.warnings.push("manifest has no icons");
        } catch {
          b.errors.push("manifest is not valid JSON");
        }
      }
      if (b.status === 200 && asset.path === "/sitemap.xml") {
        const xml = await res.text();
        const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
        b.info.push(`${locs.length} URLs in sitemap`);
        b.sitemapPaths = locs.map((l) => {
          try {
            const u = new URL(l);
            return u.pathname + u.search;
          } catch {
            return l;
          }
        });
      }
      if (b.status === 200 && asset.path === "/robots.txt") {
        const txt = await res.text();
        if (!/sitemap:/i.test(txt)) b.warnings.push("robots.txt does not reference a sitemap");
      }
    } catch (e) {
      b.errors.push(`request failed: ${e.message.split("\n")[0]}`);
    }
    out.push(b);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Internal link + hash target verification
// ---------------------------------------------------------------------------

async function auditLinks(browser, request, collected, sitemapPaths) {
  const b = bucket("internal links", "—");
  const all = new Map(collected.links);
  for (const p of sitemapPaths) {
    if (!all.has(p)) all.set(p, new Set());
    all.get(p).add("sitemap.xml");
  }

  // 1. Status of every unique path (hash + query stripped).
  const paths = new Map();
  for (const [href, sources] of all) {
    const u = new URL(href, BASE_URL);
    if (!paths.has(u.pathname)) paths.set(u.pathname, new Set());
    for (const s of sources) paths.get(u.pathname).add(s);
  }
  const statusByPath = new Map();
  await pool([...paths.keys()], CONCURRENCY, async (p) => {
    try {
      const res = await request.get(BASE_URL + p, { timeout: NAV_TIMEOUT, maxRedirects: 5 });
      statusByPath.set(p, res.status());
      const finalPath = new URL(res.url()).pathname;
      if (finalPath !== p) b.warnings.push(`${p} redirects to ${finalPath}`);
    } catch (e) {
      statusByPath.set(p, `error: ${e.message.split("\n")[0]}`);
    }
  });
  for (const [p, status] of statusByPath) {
    if (status !== 200) b.errors.push(`broken link ${p} → ${status} (linked from ${[...paths.get(p)].join(", ")})`);
  }
  b.info.push(`${paths.size} unique internal paths checked`);

  // 2. Hash targets: load each path+query that is linked with a #fragment and confirm the id exists.
  const hashGroups = new Map();
  for (const [href, sources] of all) {
    const u = new URL(href, BASE_URL);
    if (!u.hash || u.hash === "#") continue;
    if (statusByPath.get(u.pathname) !== 200) continue; // already reported
    const key = u.pathname + u.search;
    if (!hashGroups.has(key)) hashGroups.set(key, []);
    hashGroups.get(key).push({ id: decodeURIComponent(u.hash.slice(1)), href, sources });
  }
  let hashCount = 0;
  await pool([...hashGroups.entries()], CONCURRENCY, async ([target, items]) => {
    let ids = collected.ids.get(target); // exact route already audited without query
    if (!ids) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      try {
        await gotoSettled(page, BASE_URL + target);
        await progressiveScroll(page);
        ids = new Set(await page.evaluate(() => Array.from(document.querySelectorAll("[id]")).map((e) => e.id)));
      } catch (e) {
        b.errors.push(`could not load ${target} to verify anchors: ${e.message.split("\n")[0]}`);
        ids = null;
      } finally {
        await context.close().catch(() => {});
      }
    }
    if (!ids) return;
    for (const it of items) {
      hashCount++;
      if (!ids.has(it.id)) b.errors.push(`missing anchor #${it.id} on ${target} (link ${it.href} from ${[...it.sources].join(", ")})`);
    }
  });
  b.info.push(`${hashCount} hash links checked`);
  return b;
}

// ---------------------------------------------------------------------------
// Interaction checks
// ---------------------------------------------------------------------------

/** Interaction checks retry once: a dev server being edited can reload mid-check. */
async function withPage(browser, opts, name, fn, captureOpts = {}) {
  const first = await withPageOnce(browser, opts, name, fn, captureOpts);
  if (!first.errors.length) return first;
  await sleep(1500);
  const second = await withPageOnce(browser, opts, name, fn, captureOpts);
  if (!second.errors.length) {
    second.warnings.push(`flaky: passed on retry; first attempt failed with: ${first.errors.join(" ; ").slice(0, 300)}`);
  } else {
    second.info.push("failed on both attempts");
  }
  return second;
}

async function withPageOnce(browser, opts, name, fn, captureOpts = {}) {
  const b = bucket(name, opts.viewport ? `${opts.viewport.width}x${opts.viewport.height}` : "—");
  const context = await browser.newContext({ deviceScaleFactor: 1, ...opts });
  const page = await context.newPage();
  const ev = captureEvents(page, captureOpts);
  try {
    await fn(page, b);
  } catch (e) {
    b.errors.push(`check failed: ${e.message.split("\n")[0]}`);
  } finally {
    mergeEvents(b, ev);
    await context.close().catch(() => {});
  }
  return b;
}

function expect(b, cond, message) {
  if (!cond) b.errors.push(message);
  return !!cond;
}

async function hrefsIn(locator) {
  return locator.evaluateAll((els) => els.map((a) => new URL(a.getAttribute("href"), location.href).pathname));
}

async function checkMobileMenu(browser) {
  return withPage(browser, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "interaction: mobile menu", async (page, b) => {
    const res = await gotoSettled(page, BASE_URL + "/");
    expect(b, res?.status() === 200, `home returned ${res?.status()}`);
    const button = page.locator('button[aria-controls="mobile-menu"]').first();
    if (!expect(b, await button.isVisible().catch(() => false), 'menu button [aria-controls="mobile-menu"] not visible at 390px')) return;
    expect(b, await waitForHydration(page, 'button[aria-controls="mobile-menu"]'), "menu button never hydrated (no React handlers after 15s)");
    expect(b, (await button.getAttribute("aria-expanded")) === "false", "menu button aria-expanded should be false before opening");
    await button.click();
    const dialog = page.locator("#mobile-menu");
    await dialog.waitFor({ state: "visible", timeout: 5_000 }).catch(() => {});
    if (!expect(b, await dialog.isVisible(), "#mobile-menu did not become visible after clicking the menu button")) return;
    expect(b, (await dialog.getAttribute("role")) === "dialog", '#mobile-menu should have role="dialog"');
    expect(b, (await button.getAttribute("aria-expanded")) === "true", "menu button aria-expanded should be true when open");
    await sleep(800); // let the reveal finish
    const hrefs = new Set(await hrefsIn(dialog.locator("a[href]")));
    const missing = PRIMARY_NAV.filter((h) => !hrefs.has(h));
    expect(b, missing.length === 0, `mobile menu is missing nav links: ${missing.join(", ")}`);
    const focusInside = await page.evaluate(() => !!document.getElementById("mobile-menu")?.contains(document.activeElement));
    if (!focusInside) b.warnings.push("focus did not move into the mobile menu when it opened");
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden", timeout: 5_000 }).catch(() => {});
    expect(b, !(await dialog.isVisible().catch(() => false)), "Escape did not close the mobile menu");
    await sleep(200);
    const focused = await page.evaluate(() => document.activeElement?.getAttribute("aria-controls"));
    expect(b, focused === "mobile-menu", "focus did not return to the menu button after Escape");
    expect(b, (await button.getAttribute("aria-expanded")) === "false", "menu button aria-expanded should be false after closing");
    const overflowLocked = await page.evaluate(() => document.body.style.overflow);
    expect(b, overflowLocked !== "hidden", "body scroll still locked after the menu closed");
    if (!b.errors.length) b.info.push("open → 7 links → Escape → focus restored: OK");
  });
}

async function checkDesktopNav(browser) {
  return withPage(browser, { viewport: { width: 1440, height: 900 } }, "interaction: desktop nav", async (page, b) => {
    await gotoSettled(page, BASE_URL + "/");
    await waitForHydration(page, 'header nav[aria-label="Primary"] a');
    const nav = page.locator('header nav[aria-label="Primary"]').first();
    if (!expect(b, await nav.isVisible().catch(() => false), 'desktop nav[aria-label="Primary"] not visible at 1440px')) return;
    const hrefs = await hrefsIn(nav.locator("a[href]"));
    const missing = PRIMARY_NAV.filter((h) => !hrefs.includes(h));
    expect(b, missing.length === 0, `desktop nav missing links: ${missing.join(", ")}`);
    expect(b, hrefs.length === PRIMARY_NAV.length, `desktop nav has ${hrefs.length} links (expected ${PRIMARY_NAV.length})`);
    const cta = page.locator("header a", { hasText: PILOT_CTA_TEXT }).first();
    expect(b, await cta.isVisible().catch(() => false), `"${PILOT_CTA_TEXT}" CTA not visible in the header at 1440px`);
    const menuBtnVisible = await page.locator('button[aria-controls="mobile-menu"]').first().isVisible().catch(() => false);
    if (menuBtnVisible) b.warnings.push("mobile menu button is visible at 1440px");
    const current = await nav.locator('a[aria-current="page"]').count();
    expect(b, current === 1, `expected exactly one aria-current="page" link on /, found ${current}`);
    if (!b.errors.length) b.info.push("7 links + pilot CTA: OK");
  });
}

const NOT_SENT_RE = /not (yet )?(been )?(sent|connected|configured|delivered)|isn[’']t (yet )?(connected|configured)|could ?n[o’']t (be )?sen[dt]|unable to send|temporarily unavailable/i;
const SUCCESS_RE = /thank you|thanks|received|we[’']ll (be in touch|reply|get back)|message (has been )?sent|sent successfully/i;

async function checkContactForm(browser) {
  return withPage(browser, { viewport: { width: 1440, height: 900 } }, "interaction: contact form", async (page, b) => {
    const res = await gotoSettled(page, BASE_URL + "/contact");
    if (!expect(b, res?.status() === 200, `/contact returned ${res?.status()} — form not testable`)) return;
    const FORM_SEL = "form#contact-form, #contact-form form, main form";
    await page.locator(FORM_SEL).first().waitFor({ state: "attached", timeout: 10_000 }).catch(() => {});
    const form = page.locator(FORM_SEL).first();
    if (!expect(b, (await form.count()) > 0, "no contact <form> found on /contact")) return;
    expect(b, await waitForHydration(page, FORM_SEL), "contact form never hydrated (no React handlers after 15s)");
    await form.scrollIntoViewIfNeeded();
    const submit = form.locator('button[type="submit"], input[type="submit"], button:not([type])').last();
    if (!expect(b, (await submit.count()) > 0, "contact form has no submit button")) return;

    const field = (name, fallback) => form.locator(`[name="${name}"], ${fallback}`).first();
    const nameInput = field("name", 'input[autocomplete="name"]');
    const emailInput = field("email", 'input[type="email"]');
    const reasonSelect = field("reason", "select");
    const messageInput = field("message", "textarea");

    // 1. Empty submit → role=alert + aria-invalid.
    await submit.click();
    const alert = page.locator('[role="alert"]:visible').filter({ hasText: /\S/ });
    const alertShown = await alert.first().waitFor({ state: "visible", timeout: 5_000 }).then(() => true, () => false);
    if (!alertShown) {
      const nativeBlocked = await form.evaluate((f) => !f.noValidate && !f.checkValidity()).catch(() => false);
      b.errors.push(
        'empty submit: no visible role="alert" error summary appeared' +
          (nativeBlocked ? " (native browser validation blocked submit — add noValidate and render accessible errors)" : ""),
      );
    }
    const invalidCount = await form.locator('[aria-invalid="true"]').count();
    expect(b, invalidCount >= 1, 'empty submit: no field received aria-invalid="true"');
    for (const [label, loc] of [["name", nameInput], ["email", emailInput], ["message", messageInput]]) {
      if ((await loc.count()) && (await loc.getAttribute("aria-invalid")) !== "true")
        b.errors.push(`empty submit: ${label} field not marked aria-invalid="true"`);
    }
    // Focus should move to the summary or the first invalid field.
    const focusOk = await page.evaluate(
      () => !!document.activeElement && (document.activeElement.getAttribute("aria-invalid") === "true" || document.activeElement.closest('[role="alert"]') !== null),
    );
    if (!focusOk) b.warnings.push("empty submit: focus did not move to the error summary or first invalid field");

    // 2. Invalid email.
    if (await nameInput.count()) await nameInput.fill("QA Tester");
    if (await emailInput.count()) {
      await emailInput.fill("not-an-email");
      await submit.click();
      await sleep(400);
      expect(b, (await emailInput.getAttribute("aria-invalid")) === "true", 'invalid email: email field not marked aria-invalid="true"');
      const describedBy = await emailInput.getAttribute("aria-describedby");
      let errText = "";
      if (describedBy) {
        errText = await page.evaluate(
          (ids) => ids.split(/\s+/).map((id) => document.getElementById(id)?.textContent || "").join(" "),
          describedBy,
        );
      }
      const alertText = (await alert.allTextContents().catch(() => [])).join(" ");
      expect(b, /email/i.test(errText) || /email/i.test(alertText), "invalid email: no visible email error message (via aria-describedby or alert)");
    } else {
      b.errors.push("no email input found in the contact form");
    }

    // 3. Valid submission.
    if (!CONTACT_SUBMIT) {
      b.info.push("valid submission skipped (QA_CONTACT_SUBMIT=0)");
    } else {
      if (await emailInput.count()) await emailInput.fill("qa@example.com");
      if (await reasonSelect.count()) {
        const value = await reasonSelect.evaluate((s) => Array.from(s.options).find((o) => o.value && !o.disabled)?.value || "");
        if (value) await reasonSelect.selectOption(value);
        else b.errors.push("reason select has no valid option");
      }
      if (await messageInput.count())
        await messageInput.fill("This is an automated QA message checking that the contact form validates and reports delivery honestly.");
      const org = form.locator('[name="organisation"], [name="organization"]').first();
      if (await org.count()) await org.fill("QA");

      const responsePromise = page
        .waitForResponse((r) => r.request().method() === "POST" && sameOrigin(r.url()), { timeout: 20_000 })
        .catch(() => null);
      await submit.click();
      const apiRes = await responsePromise;
      const apiStatus = apiRes ? apiRes.status() : null;
      b.info.push(`submit POST ${apiRes ? apiRes.url().replace(ORIGIN, "") : "(none captured)"} → ${apiStatus ?? "n/a"}`);

      // Wait for an outcome message.
      const outcome = await page
        .waitForFunction(
          ([notSent, ok]) => {
            const nRe = new RegExp(notSent, "i");
            const sRe = new RegExp(ok, "i");
            const regions = Array.from(document.querySelectorAll('[role="status"], [role="alert"], [aria-live]'));
            const texts = regions.map((r) => (r.innerText || "").trim()).filter(Boolean);
            const all = texts.join(" \n ");
            if (nRe.test(all)) return { kind: "not-sent", text: all.slice(0, 300) };
            const status = Array.from(document.querySelectorAll('[role="status"]')).map((r) => (r.innerText || "").trim()).join(" ");
            if (sRe.test(status)) return { kind: "success", text: status.slice(0, 300) };
            const body = document.body.innerText;
            if (nRe.test(body)) return { kind: "not-sent", text: (body.match(nRe) || [""])[0] };
            return null;
          },
          [NOT_SENT_RE.source, SUCCESS_RE.source],
          { timeout: 15_000, polling: 250 },
        )
        .then((h) => h.jsonValue())
        .catch(() => null);

      if (!outcome) {
        b.errors.push(`valid submit: no success (role=status) or "not sent / not connected" message appeared (API status ${apiStatus ?? "n/a"})`);
      } else if (outcome.kind === "success") {
        if (apiStatus !== null && apiStatus >= 400) {
          b.errors.push(`valid submit: showed a SUCCESS message while the API returned ${apiStatus} — dishonest delivery state: "${outcome.text}"`);
        } else {
          b.info.push(`valid submit: success shown (API ${apiStatus}) — "${outcome.text.slice(0, 120)}"`);
        }
      } else {
        if (apiStatus === 200) b.warnings.push(`valid submit: API returned 200 but UI says not sent: "${outcome.text.slice(0, 120)}"`);
        b.info.push(`valid submit: honest "not sent" state shown (API ${apiStatus}) — "${outcome.text.replace(/\s+/g, " ").slice(0, 120)}"`);
      }
      // A 503 must not look like success anywhere visible either.
      if (apiStatus === 503) {
        const statusText = (await page.locator('[role="status"]').allInnerTexts().catch(() => [])).join(" ");
        if (SUCCESS_RE.test(statusText) && !NOT_SENT_RE.test(statusText))
          b.errors.push(`API returned 503 but role=status reads like success: "${statusText.slice(0, 120)}"`);
      }
    }
  }, {
    // The API's 4xx/5xx (e.g. 503 "not configured") is asserted against the UI state above.
    ignoreUrl: (url) => /\/api\/contact\b/.test(url),
  });
}

async function checkContactPrefill(browser) {
  return withPage(browser, { viewport: { width: 1440, height: 900 } }, "interaction: contact ?reason=clinical", async (page, b) => {
    const res = await gotoSettled(page, BASE_URL + "/contact?reason=clinical");
    if (!expect(b, res?.status() === 200, `/contact?reason=clinical returned ${res?.status()}`)) return;
    const select = page.locator('select[name="reason"], form select').first();
    await select.waitFor({ state: "attached", timeout: 10_000 }).catch(() => {});
    if (!expect(b, (await select.count()) > 0, "no reason <select> found on /contact")) return;
    const ok = await page
      .waitForFunction(() => {
        const s = document.querySelector('select[name="reason"]') || document.querySelector("form select");
        return s && s.value === "clinical";
      }, null, { timeout: 5_000 })
      .then(() => true, () => false);
    expect(b, ok, `reason select value is "${await select.inputValue()}" (expected "clinical")`);
    if (ok) b.info.push('reason preselected as "clinical": OK');
  });
}

async function checkTablist(browser) {
  return withPage(browser, { viewport: { width: 1440, height: 900 } }, "interaction: home tablist", async (page, b) => {
    await gotoSettled(page, BASE_URL + "/");
    const tablist = page.locator('[role="tablist"]').first();
    await tablist.waitFor({ state: "attached", timeout: 10_000 }).catch(() => {});
    if (!expect(b, (await tablist.count()) > 0, 'no [role="tablist"] found on /')) return;
    await waitForHydration(page, '[role="tablist"] [role="tab"]');
    await tablist.scrollIntoViewIfNeeded();
    await sleep(600);
    const tabs = tablist.locator('[role="tab"]');
    const n = await tabs.count();
    if (!expect(b, n >= 2, `tablist has ${n} tabs (need at least 2)`)) return;
    const selectedBefore = await tabs.evaluateAll((els) => els.findIndex((e) => e.getAttribute("aria-selected") === "true"));
    expect(b, selectedBefore === 0, `expected the first tab to be selected initially (got index ${selectedBefore})`);
    await tabs.first().focus();
    await page.keyboard.press("ArrowRight");
    await sleep(400);
    const state = await tabs.evaluateAll((els) => ({
      selected: els.findIndex((e) => e.getAttribute("aria-selected") === "true"),
      focused: els.findIndex((e) => e === document.activeElement),
    }));
    expect(b, state.selected === 1, `ArrowRight: aria-selected did not move to the 2nd tab (selected index ${state.selected})`);
    if (state.focused !== 1) b.warnings.push(`ArrowRight: focus is on tab index ${state.focused}, expected 1`);
    const controls = await tabs.nth(1).getAttribute("aria-controls");
    if (controls) {
      const panelVisible = await page.locator(`#${controls.replace(/([^\w-])/g, "\\$1")}`).isVisible().catch(() => false);
      expect(b, panelVisible, `tab panel #${controls} not visible after selecting the 2nd tab`);
    } else {
      b.warnings.push("tabs have no aria-controls pointing to a tabpanel");
    }
    if (!b.errors.length) b.info.push("ArrowRight moves selection: OK");
  });
}

async function checkReducedMotion(browser) {
  return withPage(browser, { viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" }, "interaction: reduced motion", async (page, b) => {
    const res = await gotoSettled(page, BASE_URL + "/");
    expect(b, res?.status() === 200, `home returned ${res?.status()}`);
    const matches = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
    expect(b, matches, "prefers-reduced-motion emulation not active");
    const h1 = page.locator("h1").first();
    const visible = await h1.waitFor({ state: "visible", timeout: 3_000 }).then(() => true, () => false);
    expect(b, visible, "h1 not visible with prefers-reduced-motion: reduce");
    if (visible) {
      const effectiveOpacity = () =>
        h1.evaluate((el) => {
          let o = 1;
          for (let n = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
          return o;
        });
      const t0 = Date.now();
      let opacity = await effectiveOpacity();
      while (opacity <= 0.9 && Date.now() - t0 < 3_000) {
        await sleep(200);
        opacity = await effectiveOpacity();
      }
      expect(b, opacity > 0.9, `h1 effective opacity is ${opacity.toFixed(2)} 3s after load under reduced motion (content hidden by an animation?)`);
      if (opacity > 0.9 && Date.now() - t0 > 600)
        b.warnings.push(`h1 took ${Date.now() - t0}ms to become opaque under reduced motion (fade not disabled?)`);
    }
    if (!b.errors.length) b.info.push("h1 visible, no errors under reduced motion: OK");
  });
}

// ---------------------------------------------------------------------------
// Reporting
// ---------------------------------------------------------------------------

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const c = (code) => (s) => (useColor ? `\x1b[${code}m${s}\x1b[0m` : s);
const red = c(31), green = c(32), yellow = c(33), dim = c(2), bold = c(1);

function printBucket(b, indent = "  ") {
  const tag = b.errors.length ? red("FAIL") : b.warnings.length ? yellow("WARN") : green("PASS");
  const status = b.status != null ? ` ${dim(`[${b.status}]`)}` : "";
  console.log(`${indent}${tag} ${b.viewport}${status}${b.title ? dim(`  “${b.title}”`) : ""}`);
  for (const e of b.errors) console.log(`${indent}    ${red("✗")} ${e}`);
  for (const w of b.warnings) console.log(`${indent}    ${yellow("!")} ${w}`);
  for (const i of b.info) console.log(`${indent}    ${dim("·")} ${dim(i)}`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const started = Date.now();
  const { chromium, request: requestApi } = await loadPlaywright();
  await mkdir(SHOT_DIR, { recursive: true });

  console.log(bold(`SAHAJ KIT QA → ${BASE_URL}`));
  console.log(dim(`routes: ${routes.length}, viewports: ${VIEWPORTS.map((v) => v.name).join("/")}, concurrency: ${CONCURRENCY}, out: ${path.relative(process.cwd(), OUT_DIR) || "."}`));

  const request = await requestApi.newContext({ ignoreHTTPSErrors: true });
  try {
    await request.get(BASE_URL + "/", { timeout: NAV_TIMEOUT });
  } catch (e) {
    console.error(red(`Cannot reach ${BASE_URL}: ${e.message.split("\n")[0]}`));
    process.exit(2);
  }

  // Warm up (dev servers compile on first request) so parallel audits don't time out.
  process.stdout.write(dim("warming up routes… "));
  await pool([...routes, ...ASSET_ROUTES.map((a) => a.path)], CONCURRENCY, (r) =>
    request.get(BASE_URL + r, { timeout: NAV_TIMEOUT }).catch(() => null),
  );
  console.log(dim("done"));

  const browser = await chromium.launch();
  const collected = { links: new Map(), ids: new Map() };

  const tasks = routes.flatMap((route) => VIEWPORTS.map((vp) => ({ route, vp })));
  let done = 0;
  const pageResults = await pool(tasks, CONCURRENCY, async ({ route, vp }) => {
    const r = await auditPage(browser, route, vp, collected);
    done++;
    if (process.stdout.isTTY) process.stdout.write(`\r${dim(`audited ${done}/${tasks.length} page views`)}   `);
    return r;
  });
  if (process.stdout.isTTY) process.stdout.write("\r\x1b[K");

  const assetResults = await auditAssets(request);
  const sitemapPaths = assetResults.find((a) => a.route === "/sitemap.xml")?.sitemapPaths || [];

  const interactionResults = await pool(
    [checkMobileMenu, checkDesktopNav, checkContactForm, checkContactPrefill, checkTablist, checkReducedMotion],
    CONCURRENCY,
    (fn) => fn(browser),
  );
  const linkResult = await auditLinks(browser, request, collected, sitemapPaths);

  await browser.close();
  await request.dispose();

  // ---- Console report ----
  const sections = [];
  console.log("");
  for (const route of routes) {
    const rs = pageResults.filter((r) => r.route === route);
    const fail = rs.some((r) => r.errors.length);
    console.log(bold(`${fail ? red("●") : green("●")} ${route}`));
    for (const r of rs) printBucket(r);
    sections.push({ section: "page", route, results: rs });
  }
  console.log(bold("\n● Metadata routes"));
  for (const r of assetResults) {
    console.log(`  ${bold(r.route)}`);
    printBucket(r, "    ");
  }
  console.log(bold("\n● Interaction checks"));
  for (const r of interactionResults) {
    console.log(`  ${bold(r.route.replace("interaction: ", ""))}`);
    printBucket(r, "    ");
  }
  console.log(bold("\n● Internal links"));
  printBucket(linkResult);

  const everything = [...pageResults, ...assetResults, ...interactionResults, linkResult];
  const failures = everything.reduce((n, r) => n + r.errors.length, 0);
  const warnings = everything.reduce((n, r) => n + r.warnings.length, 0);
  const failingChecks = everything.filter((r) => r.errors.length).length;
  const seconds = ((Date.now() - started) / 1000).toFixed(1);

  const report = {
    baseUrl: BASE_URL,
    generatedAt: new Date().toISOString(),
    durationSeconds: Number(seconds),
    summary: { checks: everything.length, failingChecks, failures, warnings, passed: failures === 0 },
    pages: pageResults,
    metadataRoutes: assetResults.map((r) => { const copy = { ...r }; delete copy.sitemapPaths; return copy; }),
    interactions: interactionResults,
    internalLinks: {
      ...linkResult,
      linked: Object.fromEntries([...collected.links].map(([href, from]) => [href, [...from]])),
    },
  };
  await writeFile(path.join(OUT_DIR, "report.json"), JSON.stringify(report, null, 2));

  console.log("");
  const line = `${failures} failure(s) across ${failingChecks}/${everything.length} checks, ${warnings} warning(s) in ${seconds}s`;
  console.log(failures ? red(bold(`✗ QA FAILED — ${line}`)) : green(bold(`✓ QA PASSED — ${line}`)));
  console.log(dim(`report: ${path.relative(process.cwd(), path.join(OUT_DIR, "report.json"))}${SCREENSHOTS ? `  screenshots: ${path.relative(process.cwd(), SHOT_DIR)}/` : ""}`));
  process.exitCode = failures ? 1 : 0;
}

main().catch((e) => {
  console.error(red(`QA script crashed: ${e.stack || e.message}`));
  process.exit(2);
});
