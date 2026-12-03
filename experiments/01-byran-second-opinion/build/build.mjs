// Experiment 01: AI plate (Codex / gpt-image-2) + live type + compliance, rendered in Chromium.
// Based on studio/engines/bin/custom_html_skeleton.mjs. Run: node build.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const GR = '/Users/ankushjha/Work/bots/graphic reels/content-desk';
const { chromium } = createRequire(`${GR}/tools/package.json`)('playwright-core');
const sharp = createRequire(`${GR}/toolchain/package.json`)('sharp');
const R = '/Users/ankushjha/Work/bots';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const EXP = path.resolve(HERE, '..');
const OUT = path.join(EXP, 'out'), QA = path.join(EXP, 'qa'), HTML = path.join(HERE, 'html');
const kit = JSON.parse(fs.readFileSync(`${R}/kits/byran-peters/kit.json`, 'utf8'));
const FONTS = `${GR}/statics/fonts`;
const F = (f) => pathToFileURL(path.join(FONTS, f)).href;
const A = (p) => pathToFileURL(path.isAbsolute(p) ? p : path.join(R, p)).href;
const W = 1080, H = 1350;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Copy. Facts: FCAC "Renewing your mortgage" (canada.ca, page dated 2025-10-15).
const copy = {
  kicker: 'Mortgage renewal · Oshawa',
  headline: 'Renewal letter here?<br>Get a <em>second opinion.</em>',
  body: 'Federally regulated lenders must send it at least 21 days before your term ends. You don’t have to renew with the same lender.',
  source: 'Source: Financial Consumer Agency of Canada, “Renewing your mortgage.”',
};

const CSS = `
@font-face{font-family:News;src:url("${F('Newsreader[opsz,wght].ttf')}");font-weight:200 800}
@font-face{font-family:News;font-style:italic;src:url("${F('Newsreader-Italic[opsz,wght].ttf')}");font-weight:200 800}
@font-face{font-family:Inst;src:url("${F('InstrumentSans[wdth,wght].ttf')}");font-weight:400 700;font-stretch:75% 100%}
*{margin:0;padding:0;box-sizing:border-box}
.slide{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#0B1220;color:#F5F2EA}
.plate{position:absolute;inset:0;width:${W}px;height:${H}px;display:block}
.copy{position:absolute;left:72px;top:76px;width:936px}
.kicker{font:600 22px/1 Inst;letter-spacing:.16em;text-transform:uppercase;color:#9CC9EE;margin-bottom:26px}
h1{font:500 98px/1.0 News;font-variation-settings:"opsz" 72;letter-spacing:-0.025em;color:#F5F2EA}
h1 em{font-style:italic;font-weight:400;color:#8FC3F0}
.body{font:400 31px/1.32 Inst;color:#E4E1D8;margin-top:28px;width:800px}
.legal{font:400 20px/1.4 Inst;color:#B9C2D0;margin-top:20px;width:900px}
.footer{position:absolute;left:0;bottom:0;width:${W}px;height:auto;display:block}`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="slide">
<img class="plate" src="${A(path.join(EXP, 'plates/plate-A-1080x1350.png'))}" alt="">
<div class="copy">
  <p class="kicker">${esc(copy.kicker)}</p>
  <h1>${copy.headline}</h1>
  <p class="body">${esc(copy.body)}</p>
  <p class="legal">${esc(kit.complianceLine)}<br>${esc(copy.source)}</p>
</div>
<img class="footer" src="${A(kit.assets.footer)}" alt="">
</div></body></html>`;

fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(QA, { recursive: true }); fs.mkdirSync(HTML, { recursive: true });
const browser = await chromium.launch({ args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--allow-file-access-from-files'] });
const pg = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
const h = path.join(HTML, '01.html');
fs.writeFileSync(h, html);
await pg.goto(pathToFileURL(h).href);
await pg.evaluate(() => document.fonts.ready);
await pg.evaluate(() => Promise.all([...document.images].map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; }))));
// Text boxes for QA (safe box, sizes, colours), written next to the render.
const boxes = await pg.evaluate(() => {
  const f = document.querySelector('.footer').getBoundingClientRect();
  return { footerTop: f.top, fonts: [...document.fonts].filter((x) => x.status === 'loaded').map((x) => x.family),
    items: [...document.querySelectorAll('.kicker,h1,.body,.legal')].map((e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
      return { sel: e.className || e.tagName, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom, size: parseFloat(cs.fontSize), color: cs.color, words: e.textContent.trim().split(/\s+/).length }; }) };
});
fs.writeFileSync(path.join(QA, 'boxes.json'), JSON.stringify(boxes, null, 1));
const png = path.join(HTML, '01@2x.png');
await pg.screenshot({ path: png });
await browser.close();
await sharp(png).resize(W, H, { kernel: 'lanczos3' }).withIccProfile('srgb').jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(path.join(OUT, 'static.jpg'));
for (const b of boxes.items) {
  const bad = b.x0 < 64 || b.x1 > 1016 || b.y0 < 56 || b.y1 > boxes.footerTop;
  console.log(`${bad ? '!' : ' '} ${b.sel.padEnd(7)} ${Math.round(b.size)}px  [${Math.round(b.x0)},${Math.round(b.y0)} → ${Math.round(b.x1)},${Math.round(b.y1)}]  ${b.words} words`);
}
console.log('fonts loaded:', [...new Set(boxes.fonts)].join(', '), '\nrendered ->', path.join(OUT, 'static.jpg'));
