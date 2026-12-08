import { chromium } from "playwright";
const L = JSON.parse(process.argv[2] ? (await import("fs")).readFileSync(process.argv[2], "utf8") : "[]");
const b = await chromium.launch({ args: ["--no-sandbox", "--lang=en-US"] });
const ctx = await b.newContext({ locale: "en-US", viewport: { width: 1200, height: 900 }, userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
const pg = await ctx.newPage();
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const read = () => pg.evaluate(() => { const q = (s) => document.querySelector(s);
  return { h1: q("h1")?.innerText, rating: q("div.F7nice")?.innerText?.replace(/\s+/g, " "), addr: q('button[data-item-id="address"]')?.getAttribute("aria-label"),
    status: [...document.querySelectorAll("span")].map((s) => s.innerText).find((t) => /Permanently closed|Temporarily closed/.test(t)),
    results: [...document.querySelectorAll("a.hfpxzc")].slice(0, 8).map((a) => [a.getAttribute("aria-label"), a.href]) }; });
const out = [];
let first = true;
for (const [id, q, must] of L) {
  try {
    await pg.goto("https://www.google.com/maps/search/" + encodeURIComponent(q) + "?hl=en", { waitUntil: "domcontentloaded", timeout: 45000 });
    if (first) { first = false; try { await pg.click('button[aria-label^="Reject all"]', { timeout: 4000 }); } catch {} }
    for (let i = 0; i < 20; i++) { if (/\/place\//.test(pg.url()) || (await pg.$("a.hfpxzc"))) break; await wait(500); }
    await wait(2500);
    let r = await read();
    if (!/\/place\//.test(pg.url()) && r.results.length) {
      const pick = r.results.find(([n]) => n && n.toLowerCase().includes(must.toLowerCase())) || r.results[0];
      await pg.goto(pick[1] + "&hl=en", { waitUntil: "domcontentloaded", timeout: 45000 }); await wait(3500); r = await read();
    }
    out.push([id, r.h1, r.rating, (r.addr || "").replace("Address: ", "").slice(0, 70), r.status || ""].join(" | "));
  } catch (e) { out.push(id + " | ERR " + e.message.slice(0, 60)); }
  console.log(out[out.length - 1]);
}
await b.close();
