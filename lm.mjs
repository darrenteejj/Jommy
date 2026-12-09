import { chromium } from "playwright";
import fs from "fs";
const b = await chromium.launch({ args: ["--no-sandbox"] });
const ctx = await b.newContext({ locale: "en-US", viewport: { width: 1200, height: 1400 }, userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
const pg = await ctx.newPage(); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await pg.goto(`https://www.google.com/maps?cid=16979197718870299763&hl=en`, { waitUntil: "domcontentloaded", timeout: 45000 });
for (let i = 0; i < 20 && !(await pg.$("h1")); i++) await wait(500); await wait(3000);
for (let k = 0; k < 12; k++) { await pg.evaluate(() => { const s = [...document.querySelectorAll('div[role="main"] div')].find((d) => d.scrollHeight > d.clientHeight + 50 && getComputedStyle(d).overflowY !== "visible"); if (s) s.scrollBy(0, 900); }); await wait(500); }
const txt = await pg.evaluate(() => document.querySelector('div[role="main"]')?.innerText || "");
fs.writeFileSync("lm_text.txt", txt);
const el = await pg.$('[aria-label*="menu" i]:not(button[role=tab])');
const lab = el ? await el.getAttribute("aria-label") : null;
const src = await pg.evaluate(() => { const e = [...document.querySelectorAll('[aria-label]')].find((x) => /lunch menu/i.test(x.getAttribute('aria-label'))); if (!e) return null; const img = e.querySelector('img') || e.closest('button,div')?.querySelector('img'); const bg = getComputedStyle(e).backgroundImage; return (img && img.src) || bg; });
fs.writeFileSync("lm_src.txt", String(lab) + "\n" + String(src));
if (el) { await el.click(); await wait(5000); await pg.screenshot({ path: "lm_click.png" }); }
let u = src && (src.match(/https?:[^")]+/) || [])[0];
if (u) { u = u.replace(/=w\d+-h\d+[^&]*/, "=w1600"); const r = await ctx.request.get(u); fs.writeFileSync("lm_menu.jpg", await r.body()); fs.writeFileSync("lm_url.txt", u); }
await b.close(); console.log("ok");
