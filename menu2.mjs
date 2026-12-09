import { chromium } from "playwright";
import fs from "fs";
const L = JSON.parse(fs.readFileSync("menu13.json", "utf8"));
const b = await chromium.launch({ args: ["--no-sandbox"] });
const ctx = await b.newContext({ locale: "en-US", viewport: { width: 1200, height: 1400 }, userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
const pg = await ctx.newPage(); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const out = {};
for (const [n, cid] of L) {
  const o = {};
  try {
    await pg.goto(`https://www.google.com/maps?cid=${cid}&hl=en`, { waitUntil: "domcontentloaded", timeout: 45000 });
    for (let i = 0; i < 20 && !(await pg.$("h1")); i++) await wait(500); await wait(3000);
    // scroll the side panel to load all sections
    for (let k = 0; k < 12; k++) { await pg.evaluate(() => { const s = [...document.querySelectorAll('div[role="main"] div')].find((d) => d.scrollHeight > d.clientHeight + 50 && getComputedStyle(d).overflowY !== "visible"); if (s) s.scrollBy(0, 900); }); await wait(500); }
    const txt = await pg.evaluate(() => document.querySelector('div[role="main"]')?.innerText || "");
    const i = txt.search(/\nMenu\n/);
    o.menuSec = i >= 0 ? txt.slice(i, i + 900) : "";
    o.menuLabels = await pg.evaluate(() => [...document.querySelectorAll('div[role="main"] [aria-label]')].map((e) => e.getAttribute("aria-label")).filter((t) => /menu/i.test(t)).slice(0, 20));
    // try to open the menu photos
    const btn = await pg.$('div[role="main"] button[aria-label*="Menu"], div[role="main"] [aria-label="Menu"]');
    if (btn) {
      await btn.click(); await wait(4000);
      await pg.screenshot({ path: `m_${n.replace(/\W/g, "")}.png` });
      o.shot = 1;
      o.after = (await pg.evaluate(() => document.body.innerText)).slice(0, 600);
    }
  } catch (e) { o.err = e.message.slice(0, 80); }
  out[n] = o; fs.writeFileSync("menu2out.json", JSON.stringify(out));
}
console.log("done"); await b.close();
