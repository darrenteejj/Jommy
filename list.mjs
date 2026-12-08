import { chromium } from "playwright";
import fs from "fs";
const RING = JSON.parse(fs.readFileSync("gring.json", "utf8"));
const inR = (p) => { let c = false; for (let i = 0, j = RING.length - 1; i < RING.length; j = i++) { const [yi, xi] = RING[i], [yj, xj] = RING[j]; if (((yi > p[0]) !== (yj > p[0])) && p[1] < ((xj - xi) * (p[0] - yi)) / (yj - yi) + xi) c = !c; } return c; };
const Q = process.argv.slice(2);
const b = await chromium.launch({ args: ["--no-sandbox"] });
const ctx = await b.newContext({ locale: "en-US", viewport: { width: 1300, height: 1000 }, userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
const pg = await ctx.newPage(); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const all = fs.existsSync("places.json") ? JSON.parse(fs.readFileSync("places.json", "utf8")) : {};
for (const q of Q) {
  // search centred on Molek at z16 so "near" results stay local
  await pg.goto("https://www.google.com/maps/search/" + encodeURIComponent(q) + "/@1.5245,103.7895,16z?hl=en", { waitUntil: "domcontentloaded", timeout: 60000 });
  for (let i = 0; i < 20 && !(await pg.$("a.hfpxzc")); i++) await wait(500);
  await wait(2000);
  let last = 0, same = 0;
  for (let k = 0; k < 40; k++) {
    const n = await pg.evaluate(() => { const f = document.querySelector('div[role="feed"]'); if (f) f.scrollBy(0, 3000); return document.querySelectorAll("a.hfpxzc").length; });
    await wait(1200);
    if (n === last) { if (++same >= 4) break; } else { same = 0; last = n; }
    if (await pg.evaluate(() => /reached the end of the list/i.test(document.body.innerText))) break;
  }
  const items = await pg.evaluate(() => [...document.querySelectorAll("a.hfpxzc")].map((a) => {
    const card = a.closest('div[jsaction]')?.parentElement || a.parentElement;
    const txt = card ? card.innerText : "";
    const r = card?.querySelector("span.MW4etd")?.innerText, c = card?.querySelector("span.UY7F9")?.innerText;
    const lines = txt.split("\n").map((s) => s.trim()).filter(Boolean);
    return { n: a.getAttribute("aria-label"), h: a.href, r, c, l: lines.slice(1, 5).join(" ¦ ") };
  }));
  let added = 0, inside = 0;
  for (const it of items) {
    const m = it.h.match(/!3d(-?[\d.]+)!4d(-?[\d.]+)/), f = it.h.match(/!1s(0x[0-9a-f]+:0x[0-9a-f]+)/);
    if (!m || !f) continue; const ll = [+m[1], +m[2]];
    if (!inR(ll)) continue; inside++;
    if (!all[f[1]]) { all[f[1]] = { n: it.n, ll, r: it.r ? +it.r : null, c: it.c ? +it.c.replace(/[(),]/g, "") : null, l: it.l, q }; added++; }
  }
  console.log(q, "| results", items.length, "inside", inside, "new", added, "total", Object.keys(all).length);
  fs.writeFileSync("places.json", JSON.stringify(all));
}
await b.close();
