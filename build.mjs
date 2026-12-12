// Builds the static portfolio into docs/ (served by GitHub Pages from /docs).
// Usage: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, ORDER, P } from "./src/content.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "docs");
const config = JSON.parse(readFileSync(join(ROOT, "site.config.json"), "utf8"));
const BASE = config.baseUrl.replace(/\/?$/, "/");
const CSS = readFileSync(join(ROOT, "src", "styles.css"), "utf8");

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const chip = s => `<span class="chip ${s[0]}">${esc(s[1])}</span>`;
const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const EV = { v: "Verified", e: "Estimate", s: "Simulated test" };

function shell({ title, description, path, image, body, current, r }) {
  const url = BASE + path;
  const nav = ORDER.map(k => `<a href="${r}${k}/"${k === current ? ' aria-current="page"' : ""}>${P[k].tag}</a>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
${image ? `<meta property="og:image" content="${BASE}${image}">` : ""}
<meta name="theme-color" content="#1E5E8A">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
${CSS}
html{-webkit-text-size-adjust:100%}
body{margin:0;padding-top:env(safe-area-inset-top,0px)}
img{max-width:100%}
.brand b{white-space:nowrap}
@media (max-width:640px){.brand span{display:none}.bar nav{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:2px}.bar nav a{padding:5px 6px}}
.skip{position:absolute;left:-9999px}.skip:focus{left:16px;top:8px;z-index:10;background:var(--panel-2);padding:6px 10px}
</style>
</head>
<body>
<a class="skip" href="#app">Skip to content</a>
<header class="bar">
  <div class="wrap">
    <a class="brand" href="${r || "./"}"><b>F. Al-Ghamdi</b><span>Industrial Engineering · Portfolio</span></a>
    <nav aria-label="Projects">${nav}</nav>
  </div>
</header>
<main class="wrap" id="app">
${body}
<footer><span>Personal portfolio of ${esc(SITE.owner)}. Not an official Aquat Food Industries website.</span><span class="mono">Updated ${esc(SITE.updated)}</span></footer>
</main>
</body>
</html>
`;
}

function home() {
  const r = "";
  const cards = ORDER.map(k => {
    const p = P[k];
    const thumb = p.thumb
      ? `<img src="${p.thumb}" alt="" loading="lazy">`
      : `<div style="height:100%;display:grid;place-items:center;font-family:var(--display);font-size:44px;font-weight:700;color:var(--muted)">22 · 5 · 5</div>`;
    return `
    <a class="card" href="${k}/">
      <div class="thumb${p.thumbDraw ? " draw" : ""}">${thumb}</div>
      <div class="body">
        <div class="meta"><span class="tag">${p.tag}</span>${chip(p.status)}</div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.short)}</p>
        <p class="label">${esc(p.phase)} · ${esc(p.dept)}</p>
      </div>
    </a>`;
  }).join("");
  const body = `
  <section class="hero">
    <div>
      <p class="label">Industrial Engineering · King Abdulaziz University, Rabigh</p>
      <h1 style="margin-top:10px">Engineering projects from my training at <em>Aquat Food Industries</em></h1>
      <p class="lede">Five projects from my summer training and my IEN 393 co-op training in Jeddah, mostly in Facilities Management. Each page states the problem, the method, my contribution and what has been verified.</p>
    </div>
    <dl class="facts">
      <div><dt>Name</dt><dd>Faisal Al-Ghamdi</dd></div>
      <div><dt>Program</dt><dd>Industrial Engineering</dd></div>
      <div><dt>Training</dt><dd>Aquat Food Industries, Jeddah</dd></div>
      <div><dt>Primary department</dt><dd>Facilities Management (FCM)</dd></div>
      <div><dt>Co-op period</dt><dd class="mono">26 Aug to 10 Dec 2026</dd></div>
    </dl>
  </section>
  <section class="phases" aria-label="Training phases">
    <div class="phase">
      <p class="label">Phase 1 · two months</p><h2>Summer training</h2>
      <p>Utility and maintenance sections, production zones, then head-office engineering.</p>
      <div class="track"><span class="primary">FCM</span><span>Electrical</span><span>Mechanical</span><span>Refrigeration & HVAC</span><span>Civil</span><span>Production (FEM)</span><span>Head office</span></div>
    </div>
    <div class="phase">
      <p class="label">Phase 2 · IEN 393 · 15 weeks</p><h2>Co-op training</h2>
      <p>A five-week rotation, then ten weeks in Facilities Management running my own projects.</p>
      <div class="track"><span>Production</span><span>Quality labs</span><span>QC & QA</span><span>Projects</span><span class="primary">FCM · Weeks 6 to 15</span></div>
    </div>
  </section>
  <div class="section-head"><h2>Projects</h2><span class="label">${ORDER.length} projects</span></div>
  <section class="grid">${cards}
  </section>
  <p class="note">Screens of the monitoring platform show synthetic demonstration data. Company operating data, internal databases, network details and source code are not published on this site.</p>
  <script>(function(){var k=location.hash.slice(1);if(${JSON.stringify(ORDER)}.indexOf(k)>-1)location.replace(k+"/");})();</script>`;
  return shell({ title: SITE.name, description: SITE.description, path: "", image: "assets/cam-overview.jpg", body, current: null, r });
}

function page(k) {
  const r = "../";
  const p = P[k], i = ORDER.indexOf(k);
  const prev = ORDER[(i + ORDER.length - 1) % ORDER.length], next = ORDER[(i + 1) % ORDER.length];
  const media = p.media.map(([t, src, cap], n) => `<figure class="${t === "video" || (n === 0 && !p.mediaClass) ? "wide" : ""}">${t === "video"
    ? `<video src="${r}${src}" poster="${r}assets/cam-video-poster.jpg" controls muted playsinline preload="metadata"></video>`
    : `<img src="${r}${src}" alt="${esc(cap)}" loading="lazy">`}<figcaption>${esc(cap)}</figcaption></figure>`).join("");
  const body = `
  <div class="crumb"><a href="${r}">← All projects</a><span class="tag">${p.tag}</span></div>
  <section class="ptitle"><h1>${esc(p.title)}</h1><p class="lede">${esc(p.lede)}</p></section>
  <section class="strip" aria-label="Project facts">
    <div><span class="label">Phase</span><b>${esc(p.phase)}</b></div>
    <div><span class="label">Department</span><b>${esc(p.dept)}</b></div>
    <div><span class="label">Period</span><b>${esc(p.period)}</b></div>
    <div><span class="label">My role</span><b>${esc(p.role)}</b></div>
    <div><span class="label">Status</span><b>${chip(p.status)}</b></div>
  </section>
  <section class="cols">
    <div class="block"><h2>Problem</h2><p>${esc(p.problem)}</p></div>
    <div class="block"><h2>Objectives</h2>${list(p.objectives)}</div>
    <div class="block"><h2>Engineering methodology</h2>${list(p.method)}</div>
    <div class="block"><h2>My contribution</h2>${list(p.contribution)}</div>
    <div class="block"><h2>Solution</h2>${list(p.solution)}</div>
    <div class="block"><h2>Key features</h2>${list(p.features)}</div>
    <div class="block full"><h2>Industrial engineering applied</h2><div class="tools">${p.ie.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="tools" style="margin-top:4px">${p.tools.map(t => `<span>${esc(t)}</span>`).join("")}</div></div>
    ${p.media.length ? `<div class="block full"><h2>Screens and evidence</h2><div class="gallery ${p.mediaClass || ""}">${media}</div></div>` : ""}
    ${p.table ? `<div class="block full"><h2>Estimated indicators</h2><div class="tw"><table class="kpis"><thead><tr>${p.table.head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${p.table.rows.map(row => `<tr>${row.map((c, j) => `<td class="${j ? "num" : ""}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>` : ""}
    <div class="block"><h2>Results</h2><div class="tw"><table class="kpis res"><tbody>${p.results.map(([a, b, e]) => `<tr><td>${esc(a)}</td><td class="num">${esc(b)}</td><td><span class="ev ${e}">${EV[e]}</span></td></tr>`).join("")}</tbody></table></div><p style="font-size:14px;color:var(--muted)">${esc(p.resultNote)}</p></div>
    <div class="block"><h2>Status</h2><div class="statusbox">${chip(p.status)}<p>${esc(p.statusText)}</p></div>
      <h2 style="margin-top:14px">Deliverables</h2>${list(p.deliverables)}
      <h2 style="margin-top:14px">Documentation</h2><ul class="docs">${p.docs.map(([a, b]) => `<li><span>${esc(a)}</span><span>${esc(b)}</span></li>`).join("")}</ul>
      <p style="font-size:13.5px;color:var(--muted)">Internal documents are available on request.</p></div>
  </section>
  <nav class="pager" aria-label="More projects"><a href="${r}${prev}/">← ${esc(P[prev].title)}</a><a href="${r}${next}/">${esc(P[next].title)} →</a></nav>`;
  return shell({ title: `${p.title} · ${SITE.name}`, description: p.short, path: `${k}/`, image: p.thumb, body, current: k, r });
}

function notFound() {
  const body = `<section class="ptitle" style="padding-block:60px 30px"><p class="label">404</p><h1>Page not found</h1><p class="lede">This address does not exist. <a href="${BASE}">Go to the portfolio home</a>.</p></section>`;
  return shell({ title: `Not found · ${SITE.name}`, description: SITE.description, path: "404.html", image: null, body, current: null, r: BASE });
}

if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, "src", "assets"), join(OUT, "assets"), { recursive: true });
writeFileSync(join(OUT, "index.html"), home());
for (const k of ORDER) { mkdirSync(join(OUT, k), { recursive: true }); writeFileSync(join(OUT, k, "index.html"), page(k)); }
writeFileSync(join(OUT, "404.html"), notFound());
writeFileSync(join(OUT, ".nojekyll"), "");
writeFileSync(join(OUT, "robots.txt"), "User-agent: *\nAllow: /\n");
console.log(`Built ${ORDER.length + 2} pages into docs/ for ${BASE}`);
