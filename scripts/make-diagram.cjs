// Renders a blog "If ... / Fix ..." diagram (desktop + mobile) and a share image.
// Usage: node scripts/make-diagram.cjs spec.json
// spec.json:
// {
//   "title": "SSS_EXAMPLE: what to check",          // heading inside the diagram
//   "label": "Fix",                                  // "Fix", "Use" or "Check"
//   "note": "Based on Oracle's ... pages.",          // small source line
//   "image": "sss-example-fixes",                    // writes public/blog/<image>.webp and <image>-mobile.webp
//   "shareTitle": "SSS_EXAMPLE in NetSuite",         // text on the 1200x630 share image
//   "shareFile": "netsuite-sss-example-share.webp",  // writes public/blog/<shareFile>
//   "pairs": [["", "If text", "Fix text"], ["mid", "...", "..."], ["stay", "...", "..."]]
// }
// Row style: "" = light teal, "mid" = amber (use once), "stay" = dark (use for the last row).
// Prints each file with its width and height; use those numbers in the <Diagram> props.
// Needs Chrome: set CHROME_PATH, or install the "puppeteer" package (it downloads Chrome).
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const R = path.resolve(__dirname, "..");
const OUT = path.join(R, "public", "blog");
const spec = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/&lt;wbr&gt;/g, "<wbr>");
const font = (f) => "data:font/woff2;base64," + fs.readFileSync(path.join(R, "app", "fonts", f)).toString("base64");
const icon =
  "data:image/svg+xml;base64," + fs.readFileSync(path.join(R, "public", "mercurion-logo-on-dark.svg")).toString("base64");

const css = `
@font-face{font-family:M;src:url(${font("manrope-latin.woff2")});font-weight:400 800}
@font-face{font-family:G;src:url(${font("space-grotesk-latin.woff2")});font-weight:500 700}
*{box-sizing:border-box;margin:0}
body{font-family:M;color:#12201F;background:#EEF7F6}
#d{padding:32px 28px 36px}
h2{font-family:G;font-weight:700;color:#0F3D3E;font-size:26px;letter-spacing:-.3px;margin-bottom:24px}
.st{display:grid;gap:12px}
.pair{display:grid;gap:0;border-radius:14px;overflow:hidden;border:1px solid #D5E5E3;background:#fff}
.desk .pair{grid-template-columns:1fr 1fr}
.q,.a{padding:14px 16px;font-size:16px;line-height:1.4}
.q{background:#CCF3EC;color:#0F3D3E;font-weight:700}
.pair.mid .q{background:#F8DDB5;color:#7A3E00}
.pair.stay .q{background:#0F3D3E;color:#fff}
.k{display:block;font-family:G;font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:.8;margin-bottom:4px;font-weight:700}
.note{margin-top:18px;font-size:14px;color:#3B4F4D}
h2,.q,.a{overflow-wrap:anywhere}
`;

const body = (cls) =>
  `<div id="d" class="${cls}"><h2>${esc(spec.title)}</h2><div class="st">${spec.pairs
    .map(
      (x) =>
        `<div class="pair ${esc(x[0])}"><div class="q"><span class="k">If</span>${esc(x[1])}</div><div class="a"><span class="k" style="color:#0D9488">${esc(
          spec.label
        )}</span>${esc(x[2])}</div></div>`
    )
    .join("")}</div><p class="note">${esc(spec.note)}</p></div>`;

const share = (title) => `<div id="d" style="width:1200px;height:630px;background:#0F3D3E;position:relative;padding:72px">
<img src="${icon}" style="height:72px;width:270px;display:block">
<div style="font-family:G;font-weight:700;color:#fff;font-size:52px;line-height:1.18;margin-top:64px;max-width:900px">${esc(title)}</div>
<div style="font-family:M;font-weight:500;color:#5EEAD4;font-size:26px;position:absolute;left:72px;bottom:86px">mercurionconsulting.com</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:16px;background:#2DD4BF"></div></div>`;

async function launch() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const exe = candidates.find((p) => fs.existsSync(p));
  const args = ["--no-sandbox", "--disable-setuid-sandbox"];
  if (exe) return require("puppeteer-core").launch({ executablePath: exe, headless: "new", args });
  return require("puppeteer").launch({ headless: "new", args });
}

(async () => {
  const b = await launch();
  const shot = async (html, w, scale, file) => {
    const p = await b.newPage();
    await p.setViewport({ width: w, height: 600, deviceScaleFactor: scale });
    await p.setContent(`<style>${css}</style>${html}`);
    await p.evaluate(() => document.fonts.ready);
    const el = await p.$("#d");
    const box = await el.boundingBox();
    const png = await el.screenshot();
    await sharp(png).webp({ lossless: true }).toFile(path.join(OUT, file));
    console.log(file, Math.round(box.width), Math.round(box.height));
    await p.close();
  };
  await shot(body("desk"), 800, 2, `${spec.image}.webp`);
  await shot(body("mob"), 360, 2, `${spec.image}-mobile.webp`);
  await shot(share(spec.shareTitle), 1200, 1, spec.shareFile);
  await b.close();
})();
