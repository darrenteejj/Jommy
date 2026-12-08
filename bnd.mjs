import { chromium } from "playwright";
import fs from "fs";
const b = await chromium.launch({ args: ["--no-sandbox"] });
const ctx = await b.newContext({ locale: "en-US", viewport: { width: 1800, height: 1400 }, deviceScaleFactor: 1, userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
const pg = await ctx.newPage(); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await pg.goto("https://www.google.com/maps/place/Taman+Molek,+Johor+Bahru,+Johor,+Malaysia?hl=en", { waitUntil: "domcontentloaded" });
for (let i = 0; i < 30 && !/@-?[\d.]+,-?[\d.]+,[\d.]+z/.test(pg.url()); i++) await wait(500);
await wait(4000);
let u = pg.url(); console.log("URL1", u.slice(0, 200));
const Z = +(process.argv[2] || 16);
const m = u.match(/@(-?[\d.]+),(-?[\d.]+),([\d.]+)z/);
const lat = +(process.argv[3] || m[1]), lng = +(process.argv[4] || m[2]);
const u2 = u.replace(/@(-?[\d.]+),(-?[\d.]+),([\d.]+)z/, `@${lat},${lng},${Z}z`);
await pg.goto(u2, { waitUntil: "domcontentloaded" }); await wait(6000);
try { await pg.click('button[aria-label="Collapse side panel"]', { timeout: 3000 }); await wait(2500); } catch { console.log("nocollapse"); }
u = pg.url(); console.log("URL2", u.slice(0, 200));
await pg.screenshot({ path: "bnd.png" });
fs.writeFileSync("bnd.json", JSON.stringify({ url: u, W: 1800, H: 1400 }));
await b.close();
