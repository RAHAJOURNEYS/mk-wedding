(() => {
"use strict";
const D = window.DETAILS, W = window.WORDS, P = window.PLACES, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const store = { get(k) { try { return localStorage.getItem("mk-" + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem("mk-" + k, v); } catch {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Kuala Lumpur clock (add ?on=2027-01-15T14:30 to preview a moment) ---------- */
const fake = new URLSearchParams(location.search).get("on");
const t0 = Date.now(), base = fake ? Date.parse(fake + ":00+08:00") || t0 : t0;
const now = () => base + Date.now() - t0;
const kl = (ms = now()) => new Date(ms + 288e5).toISOString();           // read as KL wall time
const at = (d, t) => Date.parse(`${d}T${t}:00+08:00`);
const nice = d => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

/* ---------- Language ---------- */
let lang = store.get("lang") || "en";
const ix = () => ({ en: 0, la: 1, ar: 2 })[lang] || 0;
/* Arabic-script text, with English runs kept in reading order */
const ar = s => `<span class="kz" lang="ar" dir="rtl">${esc(s).replace(/[A-Za-z0-9][A-Za-z0-9 ,'’&:-]*[A-Za-z0-9]|[0-9]/g, m => `<bdi class="lt" dir="ltr">${m}</bdi>`)}</span>`;
const w = k => lang === "ar" ? (/[؀-ۿ]/.test(W[k][2]) ? ar(W[k][2]) : esc(W[k][2])) : esc(W[k][ix()]);
const lead = k => `<p class="lead">${w(k)}</p>` + (lang === "en" ? "" : `<p class="sub">${esc(W[k][0])}</p>`);

/* ---------- Links ---------- */
const wa = (msg, who = "mustafa") => `https://wa.me/${D.contacts[who].phone.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
const tel = p => `tel:${p.replace(/[^\d+]/g, "")}`;
const maps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const ext = (href, label, cls = "btn", icon = "") => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${icon}${label}</a>`;

/* ---------- Fine-line icons, one family ---------- */
const I = {
  fly: '<rect x="14" y="8" width="36" height="48" rx="5"/><circle cx="32" cy="28" r="10"/><path d="M22 28h20M32 18c-7 6-7 14 0 20 7-6 7-14 0-20M24 47h16"/>',
  land: '<path d="M8 54h48M10 31l7 3 12 2 14 4c4 1 8 1 9-1s-2-5-6-6l-11-3-9-16-5-1 4 15-9-2-4-6-3-1 1 10"/>',
  functions: '<path d="M10 27 32 11 54 27V55H10Z"/><path d="M10 28 27 42M54 28 37 42M11 54 27 41Q32 37.500 37 41L53 54"/><path d="M17 33V20H47V33"/><path d="m32 19.500 1.700 3.300 3.600.500-2.600 2.500.600 3.600-3.300-1.700-3.300 1.700.600-3.600-2.600-2.500 3.600-.500z" class="fill"/>',
  locations: '<path d="M32 57C22 44 15 35 15 25a17 17 0 0 1 34 0c0 10-7 19-17 32z"/><circle cx="32" cy="25" r="6.5"/>',
  namaaz: '<path d="M12 56V30C12 21 15.500 16 21.500 12.700L32 7 42.500 12.700C48.500 16 52 21 52 30V56"/><path d="M22.500 56V31C22.500 26 24.500 23.300 27.500 21.500L32 19 36.500 21.500C39.500 23.300 41.500 26 41.500 31V56"/><path d="M10 30.500H24M40 30.500H54" stroke-width="2.300"/><path d="M17.300 31V56M46.700 31V56" stroke-width="1.400"/><path d="M7 56.500H57"/><path d="M32 26V33M32 33C29 35 28.500 37 28.500 39A3.500 3.500 0 0 0 35.500 39C35.500 37 35 35 32 33Z" stroke-width="1.700"/>',
  eat: '<circle cx="32" cy="33" r="15"/><circle cx="32" cy="33" r="9"/><path d="M9 12v12c0 5 6 5 6 0V12M12 12v42M55 54V12c-6 3-6 15-1 22"/>',
  explore: '<path d="M18 56V26l2-5 2-7 2 7 2 5v30M38 56V26l2-5 2-7 2 7 2 5v30M22 14V7M42 14V7M26 35h12M26 39h12M18 33h8M18 44h8M38 33h8M38 44h8M10 56h44"/>',
  hotel: '<path d="M8 52V18M8 44h48v8M56 44v-7c0-5-3-8-8-8H27v15"/><circle cx="17" cy="35" r="5"/>',
  malay: '<path d="M9 12h30v21H23l-8 7v-7H9zM44 24h11v20h-5v7l-8-7H27v-5M17 20h14M17 26h9"/>',
  apps: '<rect x="18" y="6" width="28" height="52" rx="6"/><path d="M28 51h8M25 15h6v6h-6zM34 15h6v6h-6zM25 26h6v6h-6zM34 26h6v6h-6z"/>',
  unwell: '<path d="M32 54C16 43 8 34 8 24c0-7 5-12 12-12 5 0 9 3 12 7 3-4 7-7 12-7 7 0 12 5 12 12 0 10-8 19-24 30zM32 25v14M25 32h14"/>',
  help: '<path d="M10 54l3-10a22 22 0 1 1 9 8zM23 31h.1M32 31h.1M41 31h.1"/>',
  towers: '<path d="M16 58V26l3-7 3-9 3 9 3 7v32M36 58V26l3-7 3-9 3 9 3 7v32M22 10V3M42 10V3M28 34h8M28 38h8M16 32h12M16 42h12M36 32h12M36 42h12M16 50h12M36 50h12"/>',
  fountain: '<path d="M8 50h48M14 56h36M32 46V14M32 14c-4 0-7 3-7 8M32 14c4 0 7 3 7 8M24 46c0-12-3-19-10-19M40 46c0-12 3-19 10-19M14 27c-3 0-5 2-5 6M50 27c3 0 5 2 5 6"/>',
  fish: '<path d="M10 32c8-14 26-16 36-3l9-8c-2 7-2 15 0 22l-9-8C36 48 18 46 10 32zM21 29h.1M30 24c3 5 3 11 0 16M12 12h.1M20 9h.1M50 10h.1"/>',
  hammer: '<path d="M12 50c0 5 40 5 40 0M12 50c4-6 36-6 40 0M24 40 42 18M36 10l15 11-5 7-15-11z"/>',
  brush: '<path d="M50 8 28 32M50 8c6 5-8 20-17 28M28 32l5 4c1 9-7 15-19 14 6-4 4-8 6-13 2-3 5-5 8-5M42 52h12M46 46h8"/>',
  leaf: '<path d="M32 58V26M32 40c-14 0-20-8-20-20 13 0 20 7 20 20zM32 32c0-14 7-22 20-22 0 14-7 22-20 22z"/>',
  bird: '<path d="M12 26c6-1 9-9 18-9 9 0 12 8 12 14l14 11-20 2c-12 2-20-5-18-16zM30 24h.1M12 26l7 3M26 45l-3 11M33 45l1 11M17 56h23"/>',
  dome: '<path d="M14 56V38h36v18M17 38c0-12 15-13 15-24 0 11 15 12 15 24M32 14V8M7 56h50M9 56V22l2-5 2 5v34M51 56V22l2-5 2 5v34M27 56v-8a5 5 0 0 1 10 0v8"/>',
  bag: '<path d="M13 22h38l3 35H10zM23 28v-9a9 9 0 0 1 18 0v9M24 41c4 5 12 5 16 0"/>',
  bridge: '<path d="M4 46h56M10 46V16M54 46V16M10 16c8 20 36 20 44 0M18 27v19M26 31v15M34 31v15M42 29v17M10 16 4 26M54 16l6 10M4 52h56"/>',
  kart: '<path d="M8 42h34l10-12M12 42c1-8 6-13 14-13l6 13M48 30h8M26 20h.1M26 24a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 56c16-5 32-2 56-8"/><circle cx="18" cy="46" r="5"/><circle cx="42" cy="46" r="5"/>',
  steps: '<path d="M8 56h10v-8h9v-8h9v-8h9v-8h11M30 24c0-12 8-17 15-17s13 6 13 17M8 46l32-30"/>',
  pot: '<path d="M12 28h40v14c0 8-5 13-13 13H25c-8 0-13-5-13-13zM8 32h4M52 32h4M10 28h44M24 20c-4-4 4-6 0-11M34 20c-4-4 4-6 0-11M43 20c-4-4 4-6 0-11"/>',
  firefly: '<path d="M8 50c8 5 14-3 24 0s16-3 24 0M14 42h36l-5 8M20 42V32h20v10M12 14h.1M24 21h.1M38 10h.1M50 20h.1M30 12h.1M46 29h.1M14 27h.1"/><circle cx="24" cy="21" r="3.5"/><circle cx="46" cy="29" r="3.5"/><circle cx="38" cy="10" r="3.5"/>',
  wing: '<path d="M6 24C14 8 50 8 58 24c-8-5-16-5-17-2-4-3-14-3-18 0-1-3-9-3-17 2zM9 23l22 25M23 21l8 27M41 21l-8 27M55 23 33 48M32 50v6l-5 4M32 56l5 4"/><circle cx="32" cy="47" r="2.5"/>',
  cable: '<path d="M4 14 60 6M34 10v12M18 22h32c3 0 4 2 4 5v14c0 5-3 8-8 8H22c-5 0-8-3-8-8V27c0-3 1-5 4-5zM14 36h40M34 22v14M4 58c8-8 14-7 22 0M34 58c8-7 16-7 26-1"/>',
  village: '<path d="M6 56V34l10-11 10 11v22M26 56V28l9-16 9 16v28M44 40l7-7 8 7v16M4 56h56M13 40h6M13 48h6M32 30h6M32 38h6M33 56v-9h5v9M50 46h4"/>',
  boat: '<path d="M6 42h52l-7 12H13zM14 42V28h32v14M10 28h42l-6-8H18zM23 28v14M33 28v14M6 60c8-4 12 2 20 0s14 2 32-1"/>',
  elephant: '<path d="M10 52V34c0-11 8-17 20-17 5 0 9 1 12 3 8-1 14 5 14 13v14c0 5-7 5-7 0v-7c-4 2-8 1-10-1v13h-8v-9H20v9zM39 39c-6-2-8-11-3-17M46 29h.1M10 36c-4 3-3 7-3 9"/>',
  pool: '<path d="M6 46c6-5 10 4 17 0s11 4 17 0 11 3 18 0M6 55c6-5 10 4 17 0s11 4 17 0 11 3 18 0M22 40V14c0-7 9-7 9 0M40 40V14c0-7 9-7 9 0M22 22h18M22 31h18"/>',
  pin: '<path d="M32 57C22 44 15 35 15 25a17 17 0 0 1 34 0c0 10-7 19-17 32z"/><circle cx="32" cy="25" r="6.5"/>',
  cal: '<rect x="10" y="13" width="44" height="42" rx="6"/><path d="M10 26h44M21 7v11M43 7v11M32 33v13M25.5 39.500h13"/>',
  chat: '<path d="M10 54l3-10a22 22 0 1 1 9 8z"/>',
  on: '<path d="M10 25v14h10l13 10V15L20 25zM42 24c4 5 4 11 0 16M49 17c8 9 8 21 0 30"/>',
  off: '<path d="M10 25v14h10l13 10V15L20 25zM42 25l14 14M56 25 42 39"/>',
  clock: '<circle cx="32" cy="32" r="22"/><path d="M32 19v14l9 6"/>',
  heart: '<path d="M32 54C16 43 8 34 8 24c0-7 5-12 12-12 5 0 9 3 12 7 3-4 7-7 12-7 7 0 12 5 12 12 0 10-8 19-24 30z"/>',
  play: '<path d="M10 25v14h10l13 10V15L20 25zM42 24c4 5 4 11 0 16"/>'
};
const ic = (n, c = "") => `<svg class="ic ${c}" viewBox="0 0 64 64" aria-hidden="true">${I[n]}</svg>`;

/* ---------- Music ---------- */
const music = $("#music"), muteB = $("#mute"); let muted = store.get("mute") === "1", begun = false;
music.volume = 1; // iPhones ignore this, so the quiet level is in the file itself
const paint = () => { const on = !music.paused; muteB.innerHTML = ic(on ? "on" : "off"); muteB.setAttribute("aria-label", on ? "Turn music off" : "Turn music on"); };
const play = () => muted ? Promise.resolve() : music.play().then(() => { begun = true; }).catch(() => {});
["play", "pause"].forEach(e => music.addEventListener(e, paint));
muteB.onclick = () => { if (music.paused) { muted = false; store.set("mute", "0"); play(); } else { muted = true; store.set("mute", "1"); music.pause(); } };
const firstTouch = e => { if (begun || e.target.closest?.("#mute")) return; play(); };
["pointerup", "touchend", "click", "keydown"].forEach(e => addEventListener(e, firstTouch, { passive: true }));
document.addEventListener("visibilitychange", () => { if (document.hidden) music.pause(); else if (begun) play(); });
play(); paint();

/* ---------- Visitor and tap counter (GoatCounter, no cookies, no names) ----------
   See the numbers at https://kmmk.goatcounter.com. Everything from this website starts with "mk/". */
const counting = location.protocol === "https:" && !navigator.webdriver && !/[?&]on=/.test(location.search);
const tally = (path, title, event, every) => { if (!counting) return;
  const q = new URLSearchParams({ p: "mk/" + path, t: "MK: " + title, s: screen.width, rnd: Math.random().toString(36).slice(2, 7) });
  if (document.referrer) q.set("r", document.referrer); if (event) q.set("e", "true"); if (every) q.set("ns", "true");
  const u = "https://kmmk.goatcounter.com/count?" + q; try { if (!navigator.sendBeacon?.(u)) new Image().src = u; } catch { } };
const tapName = e => { const h = e.getAttribute("href") || "";
  return /wa\.me\/97334678653/.test(h) ? "WhatsApp Mustafa" : /wa\.me\/60122013481/.test(h) ? "WhatsApp Mulla Yunus" : /wa\.me\/\?/.test(h) ? "Share places on WhatsApp" : /waze\.com/.test(h) ? "Open in Waze"
    : /google\.[a-z.]+\/maps|maps\.app/.test(h) ? "Open Google Maps" : /^tel:/.test(h) ? "Call" : /\.ics|^data:text\/calendar|calendar\.google/.test(h) ? "Add to calendar" : h[0] === "#" ? "Go to " + (h.slice(1) || "home")
    : e.dataset.l ? "Language " + e.dataset.l : e.id === "tap" || e.id === "opening" ? "Open the doors" : e.type === "checkbox" ? "Tick " + e.dataset.k : e.id === "on" ? "Explore: when" : e.id === "mood" ? "Explore: mood" : e.getAttribute("aria-label") || e.textContent.trim().replace(/\s+/g, " ").slice(0, 60) || "Other"; };
addEventListener("click", ev => { const e = ev.target.closest?.("a,button,input,select,#opening:not(.open)"); if (!e || !ev.isTrusted && e.type !== "checkbox") return; const n = tapName(e), at = document.body.classList.contains("closed") ? "opening" : document.body.dataset.page;
  tally("all-taps", "All taps", 1, 1); tally(`tap/${at}/${n}`, `${n} (${at})`, 1, 1); }, true);
let seen = ""; const pageSeen = k => { if (k !== seen) { seen = k; setTimeout(() => tally("page/" + k, "Page: " + W2(k), 0), 600); } };
const W2 = k => k === "home" ? "Home" : W[k][0];
tally("visitors", "Visitors", 0);

/* ---------- Opening ---------- */
const op = $("#opening"); let opened = false;
const enter = () => { op.classList.add("gone"); document.body.classList.remove("closed"); setTimeout(() => op.hidden = true, calm ? 0 : 1250); route(); };
const open = () => {
  if (opened) return; opened = true; op.classList.add("open");
  setTimeout(() => $("#langs button").focus({ preventScroll: true }), calm ? 0 : 3000);
};
op.addEventListener("click", e => {
  const b = e.target.closest("[data-l]");
  if (b) { setLang(b.dataset.l); enter(); return; }
  open();
});
const setLang = l => { lang = l; store.set("lang", l); document.body.dataset.lang = l; $("#lang").innerHTML = l === "ar" ? '<span class="kz">لسان</span>' : l === "la" ? "LSD" : "EN"; };
setLang(lang);
if (location.hash.length > 1 && location.hash !== "#home") { op.hidden = true; } else document.body.classList.add("closed");

/* ---------- Header controls ---------- */
$("#lang").onclick = () => sheet(`<h2>Choose a language</h2><div class="stack">${[["en", "English"], ["ar", '<span class="kz">لسان الدعوة</span>'], ["la", "Lisaan ud-Dawat"]].map(([k, t]) => `<button class="btn wide ${k === lang ? "solid" : ""}" data-set="${k}">${t}</button>`).join("")}</div>`, e => { const b = e.target.closest("[data-set]"); if (b) { setLang(b.dataset.set); closeSheet(); route(true); } });
const big = v => { document.documentElement.classList.toggle("big", v); store.set("big", v ? 1 : 0); $("#size").setAttribute("aria-pressed", v); };
big(store.get("big") === "1"); $("#size").onclick = () => big(!document.documentElement.classList.contains("big"));

/* ---------- Full-screen sheet and toast ---------- */
const sh = $("#sheet"); let back = null, shClick = null;
function sheet(html, onclick, cls = "") { back = document.activeElement; shClick = onclick; sh.className = cls; sh.innerHTML = `<div class="in">${html}<button class="btn wide close" data-close>Close</button></div>`; sh.hidden = false; document.body.classList.add("locked"); $("[data-close]", sh).focus({ preventScroll: true }); }
function closeSheet() { sh.hidden = true; document.body.classList.remove("locked"); back?.focus?.({ preventScroll: true }); }
sh.onclick = e => { if (e.target === sh || e.target.closest("[data-close]")) closeSheet(); else shClick?.(e); };
addEventListener("keydown", e => { if (e.key === "Escape" && !sh.hidden) closeSheet(); });
let tt; const toast = s => { const t = $("#toast"); t.textContent = s; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2400); };
const copy = async s => { try { await navigator.clipboard.writeText(s); toast("Address copied"); } catch { toast(s); } };

/* ---------- Skyline ---------- */
const skyline = () => {
  const b = (x, y, wd, c = "") => `<path class="${c}" d="M${x} 300V${y}h${wd}V300z"/>`;
  let far = "", near = "", win = "";
  [[0, 205, 26], [22, 182, 20], [40, 214, 30], [72, 168, 17], [88, 198, 26], [290, 190, 22], [308, 160, 18], [326, 204, 28], [352, 176, 20], [370, 196, 30]].forEach(a => far += b(...a));
  [[-4, 238, 34], [32, 222, 22], [56, 246, 32], [90, 228, 20], [112, 252, 30], [252, 250, 30], [284, 232, 24], [310, 248, 30], [342, 226, 22], [366, 244, 34]].forEach(([x, y, wd], i) => { near += b(x, y, wd); for (let r = y + 8; r < 292; r += 9) for (let c = x + 5; c < x + wd - 4; c += 7) if ((r * 7 + c * 13 + i) % 5 < 2) win += `<rect x="${c}" y="${r}" width="2.600" height="3.600"/>`; });
  const tower = x => { // tiered Petronas tower
    const t = [[17, 300, 178], [15, 178, 140], [12.500, 140, 114], [10, 114, 96], [7, 96, 84], [4, 84, 75]]; let s = "", l = "";
    t.forEach(([h, a, c]) => { s += `<path d="M${x - h} ${a}V${c + 3}l2-3h${2 * h - 4}l2 3V${a}z"/>`; for (let y = c + 6; y < a - 2; y += 5.500) l += `<path d="M${x - h + 1} ${y}h${2 * h - 2}"/>`; if (h > 9) l += `<path class="v" d="M${x - h * .42} ${a}V${c + 2}M${x + h * .42} ${a}V${c + 2}"/>`; });
    return `<g class="tw">${s}<path d="M${x - 2.500} 75 ${x} 36l2.500 39z"/><circle cx="${x}" cy="66" r="3"/></g><g class="tl">${l}</g>`; };
  return `<svg class="sky" viewBox="0 0 390 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="stars">${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 71) % 390}" cy="${(i * 37) % 130}" r="${.6 + i % 3 * .35}"/>`).join("")}</g><circle class="orb" cx="318" cy="92" r="21"/><g class="cl"><path d="M28 120h56a9 9 0 0 0-9-10 15 15 0 0 0-28-4 11 11 0 0 0-19 14zM252 142h44a8 8 0 0 0-8-8 12 12 0 0 0-22-3 9 9 0 0 0-14 11z"/></g>
  <g class="far">${far}<path d="M128 300 131 134l3-58 3 58 4 166z"/><path d="M262 300 264.500 152h5L272 300zM257 152c0-12 20-12 20 0l-4 10h-12zM266.300 142l.9-44 .9 44z"/></g>
  <g class="mid">${tower(174)}${tower(222)}<path class="tw" d="M190 188h16v7h-16z"/><path class="brace" d="m198 195-7 20M198 195l7 20"/></g><g class="near">${near}</g><g class="win">${win}</g>
  <path class="trees" d="M0 300v-14c8-9 16-3 20-6s12-7 18 0 15-4 22 1 16-6 24 0 14-3 22 0 16-7 24-1 15-4 24 0 18-5 26 0 16-5 24 0 14-6 22 0 17-4 24 0 16-7 24-1 14-3 22 0 15-5 22 1 14-6 22 0 14-4 20-1v21z"/></svg>`;
};
const part = () => { const h = +kl().slice(11, 13); return h < 6 || h >= 20 ? "night" : h >= 18 ? "dusk" : h < 9 ? "dawn" : "day"; };

/* ---------- Functions ---------- */
const F = D.functions, nextF = () => F.find(f => now() < at(f.date, f.end));
const wear = f => (f.dress ? f.dress + ". " : "") + "Theme: " + f.theme;
const calLinks = f => { const p = D.places[f.place], z = t => new Date(at(f.date, t)).toISOString().replace(/[-:]|\.\d+/g, ""); return { g: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(f.name)}&dates=${z(f.start)}/${z(f.end)}&location=${encodeURIComponent(p.name)}&details=${encodeURIComponent(wear(f))}`,
  i: `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//MK//EN\r\nBEGIN:VEVENT\r\nUID:${f.id}@mk-wedding\r\nDTSTAMP:${z(f.start)}\r\nDTSTART:${z(f.start)}\r\nDTEND:${z(f.end)}\r\nSUMMARY:${f.name.replace(/,/g, "\\,")}\r\nLOCATION:${p.name.replace(/,/g, "\\,")}\r\nDESCRIPTION:${wear(f)}\r\nEND:VEVENT\r\nEND:VCALENDAR` }; };
/* Ready-made files open straight in the iPhone calendar; if a time is edited, the link is built on the spot instead */
const go = (p, c = "") => (p.waze ? ext(p.waze, "Open in Waze", "btn" + c, ic("pin")) : "") + (p.map ? ext(p.map, p.waze ? "Google Maps" : "Open map", "btn" + (p.waze ? "" : c), p.waze ? "" : ic("pin")) : "");
const ICS = { shitaabi: "2027-01-14 18:30 22:30 masjid", mosalo: "2027-01-15 11:30 14:30 pj", darees: "2027-01-16 17:30 22:30 masjid" };
const apple = /iPhone|iPad|Macintosh/.test(navigator.userAgent);
const calBtn = f => { const l = calLinks(f); return apple ? `<a class="btn" href="${ICS[f.id] === [f.date, f.start, f.end, f.place].join(" ") ? `calendar/${f.id}.ics` : "data:text/calendar;charset=utf-8," + encodeURIComponent(l.i)}">${ic("cal")}Add to calendar</a>` : ext(l.g, "Add to calendar", "btn", ic("cal")); };
const art = { shitaabi: '<img class="p1" src="assets/pearl.png" alt=""><img class="p2" src="assets/pearl.png" alt=""><img class="p3" src="assets/pearl.png" alt=""><img class="p4" src="assets/pearl.png" alt=""><img class="gy" src="assets/gyp.webp" alt=""><img class="gy r" src="assets/gyp.webp" alt="">',
  mosalo: '<svg viewBox="0 0 200 200"><g fill="#fff"><path opacity=".75" d="M40 92h120a22 22 0 0 0-22-24 36 36 0 0 0-68-8 27 27 0 0 0-30 32z"/><path opacity=".5" d="M90 160h100a18 18 0 0 0-18-20 30 30 0 0 0-56-6 22 22 0 0 0-26 26z"/></g></svg>',
  darees: '<img class="med" src="assets/medallion.webp" alt=""><img class="vf" src="assets/vine.webp" alt=""><img class="vf r" src="assets/vine.webp" alt=""><img class="rf" src="assets/rose.webp" alt=""><img class="rf r" src="assets/rose.webp" alt="">' };
const trip = t => t ? `<p class="at trip">${ic("clock")}<span>${esc(t)}</span></p>` : "";
const fname = f => lang === "ar" && f.arabic ? ar(f.arabic) : esc(f.name);
const fCard = f => { const p = D.places[f.place], done = now() > at(f.date, f.end), today = kl().slice(0, 10) === f.date; return `<article class="fn ${f.id} ${done ? "done" : ""}" id="f-${f.id}"><div class="fart" aria-hidden="true">${art[f.id] || ""}</div><div class="fin">
  <p class="date">${nice(f.date)}${today && !done ? " <b>Today</b>" : ""}</p><h2>${fname(f)}</h2>${lang === "ar" && f.arabic ? `<p class="fen">${esc(f.name)}</p>` : ""}<dl>${f.plan.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>
  <p class="wear">${f.dress ? `<b>${esc(f.dress)}</b>` : ""}<span>Theme: ${esc(f.theme)}</span></p><p class="at">${ic("pin")}<span>${esc(p.name)}${p.map ? "" : `<small>Location coming soon</small>`}</span></p>${trip(f.travel)}<p class="at fwx"></p>
  <div class="row">${go(p)}${calBtn(f)}</div></div></article>`; };

/* ---------- Live weather for the function days (Open-Meteo, free, no key) ---------- */
const WX = { url: () => `https://api.open-meteo.com/v1/forecast?latitude=3.158&longitude=101.712&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKuala_Lumpur&start_date=${F[0].date}&end_date=${F[F.length - 1].date}`, data: window.WX_SAMPLE || null, tried: false };
const sky3 = c => c <= 1 ? ["sun", "Sunny"] : c === 2 ? ["partly", "Some sun"] : c <= 48 ? ["cloud", "Cloudy"] : c >= 95 ? ["storm", "Thunder showers"] : c <= 61 && c >= 51 ? ["rain", "Light rain"] : ["rain", "Showers"];
const sunS = '<g fill="none" stroke="#e0a13a" stroke-width="3" stroke-linecap="round">', rays = (x, y, r) => Array.from({ length: 8 }, (_, i) => `<path d="M${x} ${y - r - 5}v-5" transform="rotate(${i * 45} ${x} ${y})"/>`).join("");
const cloudS = '<path d="M18 46a10 10 0 0 1 1-20 15 15 0 0 1 28-2 11 11 0 0 1 1 22z" fill="#fff" stroke="#8aa9bf" stroke-width="2.500"/>';
const WI = { sun: `${sunS}<circle cx="32" cy="32" r="11" fill="#f7cf78"/>${rays(32, 32, 11)}</g>`, partly: `${sunS}<circle cx="42" cy="20" r="9" fill="#f7cf78"/>${rays(42, 20, 9)}</g>${cloudS}`, cloud: cloudS,
  rain: `<g transform="translate(0 -6)">${cloudS}</g><g stroke="#4b90bd" stroke-width="3" stroke-linecap="round"><path d="m22 46-3 8M33 46l-3 8M44 46l-3 8"/></g>`, storm: `<g transform="translate(0 -6)">${cloudS}</g><path d="m34 40-8 11h7l-3 9 10-13h-7l4-7z" fill="#e0a13a"/><g stroke="#4b90bd" stroke-width="3" stroke-linecap="round"><path d="m20 46-3 8M49 46l-3 8"/></g>` };
const wxDay = (f, i) => { const d = WX.data?.daily, k = d ? d.time.indexOf(f.date) : -1; return k < 0 || d.temperature_2m_max[k] == null ? null : { s: sky3(d.weather_code[k]), hi: Math.round(d.temperature_2m_max[k]), lo: Math.round(d.temperature_2m_min[k]), p: d.precipitation_probability_max?.[k] }; };
function paintWx() {
  const box = $("#wx"), A = F.map(wxDay);
  if (box) box.innerHTML = A.some(Boolean)
    ? `<div class="wx">${F.map((f, i) => `<div><b>${new Date(f.date + "T00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })}</b>${A[i] ? `<svg viewBox="0 0 64 64" aria-hidden="true">${WI[A[i].s[0]]}</svg><strong>${A[i].hi}°<small>${A[i].lo}°</small></strong><span>${A[i].s[1]}</span>${A[i].p == null ? "" : `<em>${A[i].p}% rain</em>`}` : "<span>Coming soon</span>"}</div>`).join("")}</div><p class="muted">${at(F[0].date, "00:00") - now() > 4 * 864e5 ? "An early forecast, so it may change. " : ""}It updates by itself. Source: <a class="txt" href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></p>`
    : `<p>${WX.tried ? "The live forecast isn't loading right now. " : ""}January is usually 24 to 33°C, humid, with sudden afternoon showers.</p>`;
  F.forEach((f, i) => { const e = $(`#f-${f.id} .fwx`); if (e && A[i]) e.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${WI[A[i].s[0]]}</svg><span>${A[i].s[1]}, ${A[i].hi}°C${A[i].p == null ? "" : ` · ${A[i].p}% chance of rain`}</span>`; });
}
function loadWx() {
  try { const c = JSON.parse(store.get("wx")); if (c && Date.now() - c.t < 1728e5) { WX.data = c.d; if (Date.now() - c.t < 36e5) return; } } catch {}
  const stop = new AbortController(); setTimeout(() => stop.abort(), 9000);
  fetch(WX.url(), { signal: stop.signal }).then(r => r.ok ? r.json() : Promise.reject()).then(d => { if (!d.daily?.time) throw 0; WX.data = d; store.set("wx", JSON.stringify({ t: Date.now(), d })); }).catch(() => {}).finally(() => { WX.tried = true; paintWx(); });
}

/* ---------- Small builders ---------- */
const head = (k, l) => `<div class="head"><img class="vn" src="assets/vine.webp" alt=""><img class="vn s" src="assets/vine.webp" alt="">${ic(k)}<h1 tabindex="-1">${w(k)}</h1>${lang !== "en" && W[k][0] !== W[k][ix()] ? `<p class="en">${esc(W[k][0])}</p>` : ""}${l ? lead(l) : ""}</div>`;
const ul = a => `<ul class="dots">${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const waBtn = (label, msg, cls = "btn wide solid") => ext(wa(msg), label, cls, ic("chat"));
const changed = () => `<aside class="note"><p>${w("change")}</p>${lang !== "en" ? `<p class="sub">${esc(W.change[0])}</p>` : ""}${waBtn("Tell Mustafa", "Afdal us Salaam! My travel plans have changed.\nName: \nNew flight number: \nNew date and time: ", "btn solid")}</aside>`;

/* ---------- Pages ---------- */
const TILES = ["fly", "land", "functions", "locations", "namaaz", "eat", "explore", "hotel", "malay", "apps", "unwell", "help"];
const V = {
  home() {
    const f = nextF(), d = kl().slice(0, 10), pt = part(); let c;
    if (!f) c = `<div class="count end"><h2>Shukran for celebrating with us</h2><p>Travel safely, and see you soon inshaAllah.</p></div>`;
    else if (f.date === d) c = `<a class="count today" href="#functions"><small>Today</small><strong>${fname(f)}</strong><span>${esc(f.plan[0][0])} · ${esc(f.theme)}</span></a>`;
    else { const n = Math.round((at(f.date, "00:00") - at(d, "00:00")) / 864e5); c = f === F[0] ? `<a class="count" href="#functions"><strong data-n="${n}">${n}</strong><span>${w(n === 1 ? "day1" : "days")}</span></a>` : `<a class="count today" href="#functions"><small>${n === 1 ? "Tomorrow" : "Next"}</small><strong>${fname(f)}</strong><span>${esc(f.plan[0][0])} · ${esc(f.theme)}</span></a>`; }
    return `<section class="hero ${pt}"><img class="vn" src="assets/vine.webp" alt=""><img class="vn b" src="assets/vine.webp" alt=""><img class="vn r" src="assets/vine.webp" alt=""><img class="vn r b" src="assets/vine.webp" alt=""><img class="rs" src="assets/rose.webp" alt=""><img class="rs r" src="assets/rose.webp" alt=""><div class="rim"><div class="win"><div class="greet"><h1 tabindex="-1">${w("hello")}</h1><p>${w("welcome")}</p></div>${skyline()}</div></div></section><div class="wrap">${c}
    ${D.updates?.length ? `<div class="news">${D.updates.map(u => `<p>${esc(u)}</p>`).join("")}</div>` : ""}
    <nav class="tiles" aria-label="Sections">${TILES.map((t, i) => `<a href="#${t}" style="--i:${i}">${ic(t)}<span>${w(t)}</span></a>`).join("")}</nav>
    ${f ? `<section class="wxs"><h2>Kuala Lumpur weather</h2><div id="wx"></div></section>` : ""}
    <p class="fine">${w("update")}<br>Last updated ${esc(D.lastUpdated)}</p></div>`;
  },
  fly() {
    const A = [["visa", "Approved Malaysia eVISA", "Indian passport holders need an approved visa before flying. Save a copy on your phone and print one."], ["mdac", "MDAC form filled in", "Free and only takes a few minutes. Keep the confirmation."], ["pass", "Passport", "Valid for at least 6 months from the day you arrive."], ["tix", "Return ticket and hotel booking", "Immigration may ask to see both."], ["med", "Medicines and prescriptions", "Keep them in your hand bag, with enough for the whole trip and a few days more."], ["cash", "A credit card and a little ringgit", "Credit cards are widely used and accepted in Malaysia. Small cash helps at stalls and small shops."], ["grab", "Grab app with your credit card added", "If you can, add your card before you fly, so you can use Grab straight away if you need it."], ["plug", "Type G plug adapter", "Malaysia uses the three square pins (240 V). Bahrain plugs fit, Indian plugs need an adapter."]];
    const done = (store.get("check") || "").split(",");
    return head("fly") + `<div class="wrap"><section class="card maroon"><h2>Visa</h2><p class="big">${w("visa")}</p>${lang !== "en" ? `<p class="sub">${esc(W.visa[0])}</p>` : ""}<p>From 1 January 2027, Indian passport holders need an approved visa before they fly, even for a short visit.</p><div class="row">${ext(wa("Afdal us Salaam! I need help with my Malaysia visa.\nName: "), "WhatsApp Mustafa", "btn light", ic("chat"))}${ext("https://malaysiavisa.imi.gov.my/", "Official visa site", "btn line")}</div></section>
    <section class="card"><h2>MDAC arrival form</h2><p class="big">${w("mdac")}</p>${lang !== "en" ? `<p class="sub">${esc(W.mdac[0])}</p>` : ""}<p>Everyone needs one, children too. It's free, so leave any website that asks for payment. It has travel details and a short health declaration, and one person can fill it in for the family.</p>
    <p class="q">When do you land in KL?</p><div class="chips" id="mdac">${[12, 13, 14, 15, 16, 17].map(n => `<button data-d="${n}">${n} Jan</button>`).join("")}</div><p id="mdac-out" class="answer" role="status"></p>${ext("https://imigresen-online.imi.gov.my/mdac/main", "Open the official MDAC form", "btn wide solid")}<p class="muted">Immigration also recommends its MyNIISe app. It only works for passports with a chip, so use the form above if yours has none.</p>${ext(apple ? "https://apps.apple.com/app/myniise/id6744350770" : "https://play.google.com/store/apps/details?id=my.gov.onegovappstore.niise", "Get the MyNIISe app", "btn wide")}</section>
    <section><h2>Ready to go?</h2><p class="muted">Tick things off as you pack. Your ticks stay on this phone.</p><div class="checks">${A.map(([k, t, s]) => `<label><input type="checkbox" id="c-${k}" data-k="${k}" ${done.includes(k) ? "checked" : ""}><span><b>${t}</b><small>${s}</small></span></label>`).join("")}</div></section>${changed()}</div>`;
  },
  land() {
    return head("land") + `<div class="wrap"><ol class="steps"><li><h3>Keep these in your hand</h3><p>Passport, visa copy, MDAC confirmation, and the hotel address below.</p></li>
    <li><h3>Get a SIM card</h3><p class="big">${w("sim")}</p>${lang !== "en" ? `<p class="sub">${esc(W.sim[0])}</p>` : ""}<div class="pics"><figure><img src="assets/sim-helpdesk.jpg" alt="Helpdesk counter in the arrivals hall, with the SIM counters just behind it" loading="lazy"><figcaption>Pass the Helpdesk Counter</figcaption></figure><figure><img src="assets/sim-counters.jpg" alt="A row of red SIM card counters" loading="lazy"><figcaption>The SIM counters are in a row</figcaption></figure></div>
    <div class="sims"><div><h4>7 days</h4><strong>RM35</strong><p>100 GB, unlimited local calls, hotspot</p></div><div><h4>14 days</h4><strong>RM45</strong><p>200 GB, unlimited local calls, hotspot</p></div></div><p>Look for the blue and yellow “Malaysia Tourist SIM Plan” board. Staying longer than 14 days? Tune Talk had 30 days for RM45, with 250 GB and hotspot.</p><p class="muted">Prices seen at the airport in late December 2026, so they may change.</p></li>
    <li><h3>Immigration, bags, customs</h3><p>Show your passport, visa and MDAC. If you're carrying more than US$10,000 in cash, declare it.</p></li>
    <li><h3>Change only a little money</h3><p>Airport exchange rates are very bad, so don't change too much currency here. Credit cards are widely used and accepted in Malaysia.</p></li>
    <li><h3>Your hotel</h3><p><b>${esc(D.places.hotel.name)}</b><br>${esc(D.places.hotel.address)}</p><p class="warn">There is another Four Points in Chinatown. Ours is <b>City Centre, near KLCC</b>.</p>${trip(D.places.airport.travel)}<div class="row"><button class="btn solid" data-act="address">Show address full screen</button><button class="btn" data-copy="${esc(D.places.hotel.name + ", " + D.places.hotel.address)}">Copy address</button></div></li></ol>${changed()}</div>`;
  },
  functions() { const n = nextF(), list = n ? [n, ...F.filter(f => f !== n && now() < at(f.date, f.end)), ...F.filter(f => now() >= at(f.date, f.end))] : F; return head("functions", "funcs") + `<div class="fns">${list.map(fCard).join("")}</div>`; },
  locations() {
    const c = (k, label, n, t) => { const p = D.places[k]; return `<section class="card loc"><p class="date">${label}</p><h2>${esc(p.name)}</h2>${p.address ? `<p>${esc(p.address)}</p>` : ""}${n ? `<p class="warn">${n}</p>` : ""}${p.map ? "" : `<p class="soon">Location coming soon</p>`}${trip(t)}<div class="row">${go(p, " solid")}${p.address && p.map && k !== "masjid" ? `<button class="btn" data-copy="${esc(p.name + ", " + p.address)}">Copy address</button>` : ""}${p.phone ? `<a class="btn" href="${tel(p.phone)}">Call</a>` : ""}</div></section>`; };
    return head("locations") + `<div class="wrap">${c("hotel", "Where you're staying", "City Centre, near KLCC. Not the Chinatown branch.")}${c("masjid", fname(F[0]) + " · " + fname(F[2]), "", "About 15 to 35 min from the hotel, depending on traffic")}${c("pj", fname(F[1]), "", F[1].travel)}${c("airport", "Arriving and leaving", "The airlines our guests are flying use Terminal 1. Check your ticket.", D.places.airport.travel)}</div>`;
  },
  namaaz() {
    const d = kl().slice(0, 10), N = window.NAMAAZ, ks = Object.keys(N), s = N[d] ? d : "2027-01-14";
    return head("namaaz", "times") + `<div class="wrap"><div class="chips days" id="nd">${ks.map(k => `<button data-n="${k}" aria-pressed="${k === s}"><b>${+k.slice(8)}</b> ${new Date(k + "T00:00Z").toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" })}</button>`).join("")}</div><div id="nt">${ntimes(s)}</div>
    <section class="qibla"><svg viewBox="0 0 220 220" role="img" aria-label="Qibla from Kuala Lumpur is about 292 degrees, west-northwest"><circle cx="110" cy="110" r="96"/><circle cx="110" cy="110" r="76"/>${Array.from({ length: 36 }, (_, i) => `<path transform="rotate(${i * 10} 110 110)" d="M110 14v${i % 9 ? 7 : 14}"/>`).join("")}<text x="110" y="48">N</text><text x="177" y="116">E</text><text x="110" y="183">S</text><text x="44" y="116">W</text><g class="needle" transform="rotate(292.500 110 110)"><path d="M110 24 101 114h18z"/><rect x="101" y="5" width="18" height="18" rx="2"/><path class="band" d="M101 11h18"/></g><circle cx="110" cy="110" r="7" class="hub"/></svg><div><h2>Qibla</h2><p>About <b>292°</b> in Kuala Lumpur. Face west, then turn a little towards north.</p>${ext("https://saalnaama.azhar.io/qibla?location_id=280", "Open the qibla compass", "btn solid")}</div></section>
    <section><h2>Live from Saalnaama</h2><p class="muted">Today's times for Kuala Lumpur. On Saalnaama, Zuhr ends when Asr begins.</p><div class="frame">${/claude/.test(location.hostname) ? '<p style="padding:22px">The live Saalnaama box appears here on the real website.</p>' : `<iframe title="Saalnaama namaaz times for Kuala Lumpur" src="https://saalnaama.azhar.io/embed/times?theme=light&amp;location_id=280" loading="lazy"></iframe>`}</div>${ext("https://saalnaama.azhar.io/month?year=1448&month=8&location_id=280", "Full month on Saalnaama")}</section>
    <aside class="note"><h3>Finding a prayer room</h3><p>Malls and the airport usually have one, called a <b>surau</b>, with separate areas for ladies and gents. Look for the sign, or ask “Surau di mana?”</p></aside></div>`;
  },
  eat() {
    const X = [["Belacan", "Shrimp paste. In most sambals and many gravies."], ["Ikan bilis", "Dried anchovies. On nasi lemak and in stocks."], ["Sos ikan, budu", "Fish sauce."], ["Sos tiram", "Oyster sauce. In stir-fries and many noodles."], ["Udang kering", "Dried shrimp."], ["Petis, cincalok", "Thick prawn paste and fermented shrimp."], ["Keropok", "Crackers, usually prawn or fish."]];
    return head("eat", "halal") + `<div class="wrap"><section class="card maroon waiter"><h2>Show this to the waiter</h2><p class="ms" lang="ms">Saya tidak makan makanan laut, belacan atau sos ikan.</p><p>I don't eat seafood, shrimp paste or fish sauce.</p><button class="btn light" data-act="waiter">Open the full card</button></section>
    <section><h2>Names to watch for</h2><dl class="names2">${X.map(([a, b]) => `<dt lang="ms">${a}</dt><dd>${b}</dd>`).join("")}</dl></section>
    <section><h2>Dishes to check carefully</h2>${ul(["<b>Nasi lemak</b> and anything with <b>sambal</b>: usually has anchovies and shrimp paste.", "<b>Lemak and rendang tarkaris:</b> ask every time, even when it's chicken or mutton.", "<b>Nasi kandar mixed gravy</b> often has fish. Ask for chicken or mutton gravy only, from its own pot.", "<b>Fried rice, noodles and kangkung:</b> often cooked with belacan or oyster sauce.", "<b>Laksa, tom yam, rojak and curry mee:</b> best avoided."])}</section>
    <section><h2>Easier choices</h2><p class="muted">Still ask each time.</p>${ul(["Roti canai with plain dal", "Tandoori chicken, naan and biryani at Indian Muslim restaurants", "Chicken satay, after checking the marinade and sauce", "Fresh fruit, teh tarik and coconut water"])}</section>
    <section><h2>Three questions that help</h2>${ul(["Is there shrimp paste, fish sauce or oyster sauce in it?", "Is the stock or gravy made with anchovies?", "Is it fried in the same oil as prawns or fish?"])}<p>Ask for a clean pan and fresh oil. “Pork-free” on a sign does not mean halal.</p></section>
    <aside class="note"><h3>At the hotel</h3><p>${w("hotelask")}</p></aside></div>`;
  },
  explore() { return head("explore", "ideas") + `<div class="wrap"><div class="chips" id="who" role="group" aria-label="Who is going">${[["", "Everyone"], ["e", "Elders"], ["m", "40 to 60"], ["y", "Young crowd"], ["f", "With kids"]].map(([k, t]) => `<button data-who="${k}" aria-pressed="${k === X.who}">${t}</button>`).join("")}</div>
    <div class="sel"><label>When are you free?<select id="on">${[["", "Any time"], ["thu", "Thursday, before Shitaabi"], ["fri1", "Friday morning"], ["fri2", "Friday, after lunch"], ["sat", "Saturday, before 5 pm"], ["sun", "Sunday, all day"], ["mon", "Monday"]].map(([k, t]) => `<option value="${k}" ${k === X.on ? "selected" : ""}>${t}</option>`).join("")}</select></label><label>In the mood for<select id="mood">${["", "Chill", "Adventure", "Hands-on", "Explore & eat", "Day trip"].map(m => `<option value="${esc(m)}" ${m === X.mood ? "selected" : ""}>${esc(m) || "Anything"}</option>`).join("")}</select></label></div>
    <button class="btn wide gold" data-act="surprise">Surprise me</button><p id="hits" class="muted" role="status"></p><div id="places"></div>
    <aside class="note"><h3>Good to know</h3><p>Forest parks, waterfalls and hiking trails in Selangor are closed until 31 January 2027, so please skip those. Rain is common in the afternoon, so mornings are best outdoors.</p><p>Prices are approximate. Please check times before you go.</p></aside></div><div id="saved" hidden></div>`; },
  hotel() { const h = D.places.hotel; return head("hotel") + `<div class="wrap"><section class="card"><h2>${esc(h.name)}</h2><p>${esc(h.address)}</p><div class="facts"><div><small>Check-in</small><b>3 pm</b></div><div><small>Checkout</small><b>12 pm</b></div><div><small>Breakfast</small><b>Included</b></div></div><div class="row">${go(h, " solid")}<a class="btn" href="${tel(h.phone)}">Call the hotel</a></div><p class="muted">+60 3-2706 9099</p></section>
    <section><h2>In your room</h2>${ul(["Wi-Fi", "Slippers", "Iron", "Toiletries"])}</section><section><h2>To enjoy</h2>${ul(["Outdoor pool with a water slide", "Spa on level 3", "24-hour gym", "Kids' club"])}<p class="muted">Ask reception for opening hours.</p></section>
    <aside class="note"><h3>Food at the hotel</h3><p>${w("hotelask")}</p>${lang !== "en" ? `<p class="sub">${esc(W.hotelask[0])}</p>` : ""}<p>This includes tarkaris such as lemak and rendang.</p></aside>
    <section><h2>Going home</h2><ol class="steps"><li><h3>Check out by 12 pm</h3><p>Flying later? Ask the front desk to keep your bags.</p></li><li><h3>Look twice</h3><p>Passport, chargers, medicines, jewellery, and the room safe.</p></li><li><h3>Leave in good time</h3><p>The airport is about an hour away by car, longer in rush hour or rain. Aim to be there 3 hours before your flight.</p></li><li><h3>Check your terminal</h3><p>It's printed on your ticket.</p></li></ol></section>${waBtn("Ask Mustafa about the hotel", "Afdal us Salaam! I have a question about the hotel: ")}</div>`; },
  malay() { return head("malay", "phr") + `<div class="wrap flips">${window.PHRASES.map(([a, b, c], i) => `<button class="flip" data-i="${i}" aria-label="${esc(c)}: ${esc(a)}. Tap to hear it."><small>${c}</small><b lang="ms">${a}</b><em>${b}</em>${ic("on")}</button>`).join("")}</div><div class="wrap"><p class="muted">“Encik” for gents and “Puan” for ladies is a polite way to begin.</p></div>`; },
  apps() {
    return head("apps") + `<div class="wrap"><div class="list">${[["Grab", (lang === "en" ? "" : w("grab") + "<br>") + esc(W.grab[0])], ["Waze", "Best for driving. Locals find its directions the most accurate, and our venue and hotel buttons open in it."], ["Google Maps", "Best for exploring. Use it to search for places, see what's nearby and find your way on foot. Save the Kuala Lumpur map for when you have no signal."], ["Google Translate", "Download Malay, then point your camera at a menu."], ["Klook", "Tickets for attractions, often cheaper than at the door."]].map(([a, b, u]) => `<div><b>${u ? `<a href="${u}" target="_blank" rel="noopener">${a}</a>` : a}</b><p>${b}</p></div>`).join("")}</div>
    <h2>Good to know in Malaysia</h2><div class="list">${[["Time", "KL is 2½ hours ahead of India and 5 hours ahead of Bahrain."], ["Money", "Ringgit (RM). Credit cards are widely used and accepted, with cash for small stalls. Don't change too much currency at the airport, because the rates there are very bad."], ["Weather", "Around 24 to 33°C, humid, with sudden heavy showers."], ["Water", "Drink bottled or boiled water, not from the tap."], ["Shoes", "Take them off before entering masjids and homes."], ["Hands", "Give and receive with your right hand. Point with your thumb, not a finger."], ["Tipping", "Not expected. Most restaurants add a service charge."], ["Smoking", "Banned in restaurants, malls and most covered places, with heavy fines."], ["Bags", "KL is generally safe. Carry bags on the side away from the road."]].map(([a, b]) => `<div><b>${a}</b><p>${b}</p></div>`).join("")}</div></div>`;
  },
  unwell() {
    const H = [["Prince Court Medical Centre", "24-hour emergency, in the city centre", "+60321600999", "+60 3-2160 0999", "Prince Court Medical Centre"], ["Gleneagles Hospital Kuala Lumpur", "24-hour emergency, on Jalan Ampang", "+60341413131", "+60 3-4141 3131", "Gleneagles Hospital Kuala Lumpur"]];
    return head("unwell") + `<div class="wrap"><section class="card maroon"><p class="big">${w("emergency")}</p>${lang !== "en" ? `<p class="sub">${esc(W.emergency[0])}</p>` : ""}<p>Ambulance, police and fire. The call is free.</p><a class="btn light wide" href="tel:999">Call 999</a></section>
    <h2>Hospitals near the hotel</h2>${H.map(h => `<section class="card"><h3>${h[0]}</h3><p>${h[1]}<br><b>${h[3]}</b></p><div class="row"><a class="btn solid" href="tel:${h[2]}">Call</a>${ext(maps(h[4]), "Open map", "btn", ic("pin"))}</div></section>`).join("")}
    <section><h2>Something small?</h2>${ul(["Pharmacies such as Guardian and Watsons are in most malls, including Suria KLCC.", "The hotel reception can help you find a clinic.", "Drink plenty of water. The heat catches everyone."])}</section>
    <section><h2>Keep with you</h2>${ul(["Your medicines, their names and your prescription", "Passport copy", "Any allergies, written down"])}</section>
    <aside class="note"><h3>Let us know</h3><p>Please tell Mustafa, even for something small.</p><div class="row">${waBtn("Tell Mustafa", "Afdal us Salaam! Someone in our group is not feeling well.\nName: \nWhere we are: ", "btn solid")}<a class="btn" href="#help">More help</a></div></aside></div>`;
  },
  help() {
    const q = [["Visa or MDAC", "I need help with my visa or MDAC.\nName: "], ["Hotel", "I have a question about the hotel: "], ["My travel plans changed", "My travel plans have changed.\nName: \nNew flight number: \nNew date and time: "], ["Functions and timings", "I have a question about the functions: "], ["Something else", ""]], m = D.contacts.malaysia, b = D.contacts.backup;
    return head("help", "helplead") + `<div class="wrap"><div class="asks">${q.map(([a, t]) => ext(wa("Afdal us Salaam! " + t), a, "ask", ic("chat"))).join("")}</div><p class="muted">Mustafa: ${esc(D.contacts.mustafa.phone)}</p>
    ${b?.phone ? `<section class="card"><h3>On function days</h3><p>${esc(b.name)}</p>${ext(wa("Afdal us Salaam! ", "backup"), "WhatsApp", "btn", ic("chat"))}</section>` : ""}
    <section class="quiet"><p>${w("msia")}</p>${lang !== "en" ? `<p class="sub">${esc(W.msia[0])}</p>` : ""}<p>${ext(wa("Afdal us Salaam! I am in Malaysia and need help. ", "malaysia"), `Message ${esc(m.name)}`, "txt")} · <a class="txt" href="${tel(m.phone)}">Call</a></p></section><p class="muted">Medical emergency? Call <a class="txt" href="tel:999">999</a>, or see <a class="txt" href="#unwell">If you feel unwell</a>.</p></div>`;
  }
};
const ntimes = k => { const n = window.NAMAAZ[k], L = ["Fajr", "Sunrise", "Zawaal", "Zuhr end", "Maghrib"], ap = ["am", "am", "pm", "pm", "pm"]; return `<p class="hijri">${n[0]} Shaban al-Karim 1448 · ${nice(k)}</p><div class="times">${L.map((l, i) => `<div class="${i === 4 ? "mg" : ""}"><span>${l}</span><b>${n[i + 1]} <small>${ap[i]}</small></b></div>`).join("")}</div>`; };

/* ---------- Explore ---------- */
const X = { who: "", on: "", mood: "" }, saved = new Set((store.get("saved") || "").split(",").filter(Boolean));
const nowWindow = () => { const s = kl(), d = s.slice(8, 10), h = +s.slice(11, 13), m = s.startsWith("2027-01-"); return !m ? "" : d === "14" && h < 17 ? "thu" : d === "15" ? (h < 11 ? "fri1" : "fri2") : d === "16" && h < 17 ? "sat" : d === "17" ? "sun" : d === "18" ? "mon" : ""; };
X.on = nowWindow();
const hits = () => P.filter(p => (!X.who || p.who.includes(X.who)) && (!X.on || p.on.split(" ").includes(X.on)) && (!X.mood || p.mood === X.mood)).sort((a, b) => (X.who ? (a.who[0] === X.who ? 0 : 1) - (b.who[0] === X.who ? 0 : 1) : 0) || (b.top || 0) - (a.top || 0));
const pCard = p => `<article class="pl ${p.c}"><div class="pic">${ic(p.art)}</div><div class="pin"><p class="mood">${esc(p.mood)}${p.top ? " · Don't miss" : ""}</p><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><ul class="tags">${p.f.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="n">${esc(p.n)}</p>${p.food ? `<p class="n"><b>Food:</b> check every dish for seafood. <a href="#eat">Waiter card</a></p>` : ""}<div class="row">${ext(maps(p.q), "Map", "btn", ic("pin"))}${p.b ? ext(p.b, "Tickets and info") : ""}<button class="btn save" data-save="${p.id}" aria-pressed="${saved.has(p.id)}">${ic("heart")}<span>${saved.has(p.id) ? "Saved" : "Save"}</span></button></div></div></article>`;
const drawPlaces = () => { const h = hits(); if (!$("#places")) return; $("#hits").textContent = h.length ? `${h.length} ${h.length === 1 ? "idea" : "ideas"} for you` : "Nothing matches all three. Try “Any time” or “Anything”."; $("#places").innerHTML = h.map(pCard).join(""); drawSaved(); };
const drawSaved = () => { const s = $("#saved"); if (!s) return; s.hidden = !saved.size; s.innerHTML = ext("https://wa.me/?text=" + encodeURIComponent("Shall we go here in KL?\n\n" + P.filter(p => saved.has(p.id)).map(p => `• ${p.t}\n${maps(p.q)}`).join("\n\n")), `Share my ${saved.size} saved on WhatsApp`, "btn wide solid", ic("heart")); };
const surprise = () => { const h = hits(); if (!h.length) return toast("Try a wider choice first"); const p = h[Math.floor(Math.random() * h.length)]; sheet(`<p class="lead">How about this?</p>${pCard(p)}<button class="btn wide gold" data-act="surprise">Another idea</button>`, clicks, "sur"); };

/* ---------- Clicks inside pages ---------- */
function clicks(e) {
  const t = e.target.closest("button,a"); if (!t) return; const d = t.dataset;
  if (sh.contains(t) && t.matches("a[href^='#']")) closeSheet();
  if (d.copy) copy(d.copy);
  if (d.act === "surprise") surprise();
  if (d.act === "waiter") sheet(`<div lang="ms"><p class="w1">Maaf, saya tidak makan sebarang makanan laut.</p><p class="w2">Tolong pastikan makanan saya <b>TIADA</b>:</p><ul class="w3">${["Ikan", "Udang", "Sotong", "Ketam dan kerang", "Belacan", "Ikan bilis", "Sos ikan", "Sos tiram", "Udang kering"].map(x => `<li>${x}</li>`).join("")}</ul><p class="w2">Tolong guna kuali dan minyak yang bersih. Terima kasih.</p></div><p class="sub">Sorry, I don't eat any seafood. Please make sure my food has no fish, prawns, squid, crab, shellfish, shrimp paste, anchovies, fish sauce, oyster sauce or dried shrimp. Please use a clean pan and clean oil. Thank you.</p>`, null, "wait");
  if (d.act === "address") sheet(`<p class="w2">Hotel</p><p class="w1">Four Points by Sheraton Kuala Lumpur, <b>City Centre</b></p><p class="w1 s">${esc(D.places.hotel.address)}</p><p class="w2">Dekat KLCC. Bukan di Chinatown.</p><p class="sub">Near KLCC. Not in Chinatown.</p>`, null, "wait");
  if (d.save) { saved.has(d.save) ? saved.delete(d.save) : saved.add(d.save); store.set("saved", [...saved].join(",")); $$(`[data-save="${d.save}"]`).forEach(b => { b.setAttribute("aria-pressed", saved.has(d.save)); $("span", b).textContent = saved.has(d.save) ? "Saved" : "Save"; }); drawSaved(); }
  if ("who" in d) { X.who = d.who; $$("#who button").forEach(b => b.setAttribute("aria-pressed", b === t)); drawPlaces(); }
  if (d.n && t.closest("#nd")) { $$("#nd button").forEach(b => b.setAttribute("aria-pressed", b === t)); $("#nt").innerHTML = ntimes(d.n); }
  if (d.d) { $$("#mdac button").forEach(b => b.setAttribute("aria-pressed", b === t)); $("#mdac-out").innerHTML = `Fill it in on <b>${nice("2027-01-" + String(d.d - 2).padStart(2, 0))}</b> or after, and before you board.`; }
  if (d.i) { t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1400); speak(window.PHRASES[d.i][0]); }
}
const speak = s => { const S = window.speechSynthesis; if (!S) return toast("This phone can't read the card aloud"); const v = S.getVoices(), u = new SpeechSynthesisUtterance(s), m = v.find(x => /^ms/i.test(x.lang)) || v.find(x => /^id/i.test(x.lang)); if (v.length && !m) return toast("This phone has no Malay voice, so please read the card"); u.lang = m ? m.lang : "ms-MY"; if (m) u.voice = m; u.rate = .8; S.cancel(); S.speak(u); };
window.speechSynthesis?.getVoices();
const view = $("#view"); view.addEventListener("click", clicks);
view.addEventListener("change", e => { const t = e.target; if (t.id === "on" || t.id === "mood") { X[t.id] = t.value; drawPlaces(); } if (t.dataset.k) store.set("check", $$(".checks input:checked").map(i => i.dataset.k).join(",")); });

/* ---------- Pages and page mood ---------- */
function route(keep) {
  const k = V[location.hash.slice(1)] ? location.hash.slice(1) : "home", f = nextF(), d = kl().slice(0, 10);
  document.body.dataset.page = k; document.body.dataset.mood = f && f.date === d ? f.id : "";
  const help = k === "help" ? "" : `<div class="ask-bar">${ext(wa("Afdal us Salaam! "), w("wa"), "btn wide solid", ic("chat"))}</div>`;
  view.innerHTML = `<div class="page">${V[k]()}</div>${help}<footer><img class="vn" src="assets/vine.webp" alt=""><img class="vn r" src="assets/vine.webp" alt=""><i></i><p>Background music: Murtaza Raghib · © 2027 MQS Solutions</p></footer>`;
  if (k === "explore") drawPlaces();
  paintWx();
  if (!calm && keep !== true) $$(".tiles .ic *, .head > .ic *", view).forEach(e => e.setAttribute("pathLength", 1));
  if (k === "home" && !calm && !keep) count();
  if (!document.body.classList.contains("closed")) pageSeen(k);
  document.title = k === "home" ? "Mustafa & Khadijah · Kuala Lumpur" : W[k][0] + " · Mustafa & Khadijah";
  if (keep !== true) { scrollTo(0, 0); if (!document.body.classList.contains("closed") && k !== "home") $("h1", view)?.focus({ preventScroll: true }); }
}
function count() { const e = $("[data-n]"); if (!e) return; const n = +e.dataset.n, s = performance.now(); const f = t => { const p = Math.min(1, (t - s) / 900); e.textContent = Math.round(n * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
addEventListener("hashchange", () => { closeSheet(); if (!op.hidden && opened) { op.hidden = true; document.body.classList.remove("closed"); } route(); });
loadWx(); route();
/* Coming back to an open tab: if the website has changed since, load the new one */
const ver = t => (t.match(/app\.js\?v=(\d+)/) || [])[1], mine = ver(document.documentElement.innerHTML); let asked = Date.now();
const fresh = () => { if (document.hidden || Date.now() - asked < 6e4) return; asked = Date.now(); fetch("index.html", { cache: "reload" }).then(r => r.ok ? r.text() : "").then(t => { if (ver(t) && ver(t) !== mine) location.reload(); }).catch(() => {}); };
document.addEventListener("visibilitychange", fresh); addEventListener("pageshow", fresh);
})();
