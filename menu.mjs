import { chromium } from "playwright";
import fs from "fs";
const L = JSON.parse(fs.readFileSync("menu13.json", "utf8"));
const b = await chromium.launch({ args: ["--no-sandbox"] });
const ctx = await b.newContext({ locale: "en-US", viewport: { width: 1200, height: 1100 }, userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
const pg = await ctx.newPage(); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const out = {};
for (const [n, cid] of L) {
  const o = { tabs: [], menu: "", topics: [], dishes: "" };
  try {
    await pg.goto(`https://www.google.com/maps?cid=${cid}&hl=en`, { waitUntil: "domcontentloaded", timeout: 45000 });
    for (let i = 0; i < 20 && !(await pg.$("h1")); i++) await wait(500); await wait(3000);
    o.tabs = await pg.$$eval('button[role="tab"]', (a) => a.map((x) => x.getAttribute("aria-label") || x.innerText));
    // overview: popular dishes / menu highlights text
    o.dishes = await pg.evaluate(() => { const t = document.querySelector('div[role="main"]')?.innerText || ""; const i = t.search(/Popular dishes|Menu highlights|Menu\n/); return i >= 0 ? t.slice(i, i + 700) : ""; });
    const mt = await pg.$('button[role="tab"][aria-label^="Menu"]');
    if (mt) { await mt.click(); await wait(3500); o.menu = await pg.evaluate(() => (document.querySelector('div[role="main"]')?.innerText || "").slice(0, 1800)); }
    const rt = await pg.$('button[role="tab"][aria-label^="Reviews"]');
    if (rt) { await rt.click(); await wait(3500); o.topics = await pg.$$eval('button[role="radio"]', (a) => a.map((x) => x.getAttribute("aria-label") || x.innerText).filter(Boolean)); }
  } catch (e) { o.err = e.message.slice(0, 80); }
  out[n] = o; fs.writeFileSync("menu13out.json", JSON.stringify(out));
}
console.log("done"); await b.close();
