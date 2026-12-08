import { chromium } from "playwright";
import fs from "fs";
const L = JSON.parse(fs.readFileSync("cids.json", "utf8"));
const b = await chromium.launch({ args: ["--no-sandbox"] });
const ctx = await b.newContext({ locale: "en-US", viewport: { width: 1200, height: 1000 }, userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
const pg = await ctx.newPage(); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const out = {};
for (const [hex, cid] of L) {
  try {
    await pg.goto(`https://www.google.com/maps?cid=${cid}&hl=en`, { waitUntil: "domcontentloaded", timeout: 45000 });
    for (let i = 0; i < 20 && !(await pg.$("h1")); i++) await wait(500); await wait(2500);
    try { const hb = await pg.$('[aria-label*="Hours"], [data-item-id="oh"], div.OMl5r'); if (hb) { await hb.click(); await wait(1200); } } catch {}
    const r = await pg.evaluate(() => { const q = (s) => document.querySelector(s);
      const rows = [...document.querySelectorAll("table tr")].map((t) => t.innerText.replace(/\s+/g, " ").trim()).filter((t) => /day/.test(t)).slice(0, 7);
      return { h1: q("h1")?.innerText, addr: q('button[data-item-id="address"]')?.getAttribute("aria-label")?.replace("Address: ", ""), hours: rows,
        status: [...document.querySelectorAll("span")].map((s) => s.innerText).find((t) => /Permanently closed|Temporarily closed/.test(t)) || "" }; });
    out[hex] = r;
  } catch (e) { out[hex] = { err: e.message.slice(0, 50) }; }
  fs.writeFileSync("det.json", JSON.stringify(out));
}
console.log("done", Object.keys(out).length);
await b.close();
