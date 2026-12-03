// Experiment 02: ChatGPT plate + a renewal statement set in code ON the paper, marked up with seeded marker
// annotations (statics/assets/hand.js), brand header, compliance and footer. Run: node build.mjs
// Pass 1 renders the letter flat (transparent) so marks align in the letter's own frame;
// pass 2 places it on the photographed sheet (measured rotation) with multiply blend.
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
const paper = JSON.parse(fs.readFileSync(path.join(EXP, 'plates/paper.json'), 'utf8'));
const FONTS = `${GR}/statics/fonts`;
const F = (f) => pathToFileURL(path.join(FONTS, f)).href;
const U = (p) => pathToFileURL(path.isAbsolute(p) ? p : path.join(R, p)).href;
const HANDJS = U(`${GR}/statics/assets/hand.js`);
const W = 1080, H = 1350, LW = Math.round(paper.width), LH = 700;
const RED = '#C8102E';            // felt-tip red (matches the marker in the photo)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const FONTFACES = `
@font-face{font-family:Archivo;src:url("${F('Archivo[wdth,wght].ttf')}");font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:News;src:url("${F('Newsreader[opsz,wght].ttf')}");font-weight:200 800}
@font-face{font-family:News;font-style:italic;src:url("${F('Newsreader-Italic[opsz,wght].ttf')}");font-weight:200 800}
@font-face{font-family:Plex;src:url("${F('IBMPlexSans[wdth,wght].ttf')}");font-weight:100 700;font-stretch:85% 100%}
@font-face{font-family:Mono;src:url("${F('IBMPlexMono-Medium.ttf')}")}
@font-face{font-family:Pen;src:url("${F('NanumPenScript-Regular.ttf')}")}`;

// ---------- pass 1: the letter (lender's statement, illustrative) ----------
// Fields: what FCAC says a renewal statement must contain. Notes: FCAC "Renewing your mortgage" (2025-10-15).
const note = (n, text) => `<div class="note"><span class="num" data-mark="circle" data-mark-pad="6">${n}</span> ${text}</div>`;
const LETTER_CSS = `${FONTFACES}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:transparent}
.slide{position:relative;width:${LW}px;height:${LH}px;color:#23211e;font-family:Plex;--color-mark-ink:${RED}}
.marks{position:absolute;inset:0;width:${LW}px;height:${LH}px;pointer-events:none;overflow:visible}
.pad{position:absolute;left:46px;top:34px;width:${LW - 80}px}
.head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #2a2824;padding-bottom:10px}
.lender{font:600 17px/1.2 Plex;letter-spacing:.14em;text-transform:uppercase;color:#4a4740}
.lender small{display:block;font:400 15px/1.3 Plex;letter-spacing:.04em;text-transform:none;color:#6b675e}
.stamp{font:700 17px/1 Plex;letter-spacing:.16em;color:${RED};border:2.5px solid ${RED};padding:6px 10px 5px;transform:rotate(-7deg);opacity:.85}
h2{font:500 33px/1.1 News;margin:16px 0 4px}
.dear{font:400 19px/1.3 Plex;color:#4a4740;margin-bottom:8px}
.row{display:grid;grid-template-columns:400px 1fr;align-items:center;column-gap:26px;min-height:46px}
.row.tall{min-height:84px}
.field{display:flex;align-items:baseline;font:500 21px/1.2 Plex;border-bottom:1.5px dotted #8d887c;padding:6px 0 7px}
.field .lab{flex:1}
.field .val{font:500 21px/1 Mono;color:#3b3833}
.note{font:400 33px/0.98 Pen;color:${RED}}
.note .num{display:inline-block;font:400 34px/1 Pen;margin-right:2px}
.fine{font:400 17px/1.35 Plex;color:#4a4740}`;
const letterHTML = `<!doctype html><html><head><meta charset="utf-8"><style>${LETTER_CSS}</style></head><body>
<div class="slide">
 <div class="pad">
  <div class="head"><p class="lender">Your lender<small>Mortgage services</small></p><p class="stamp">ILLUSTRATIVE</p></div>
  <h2>Mortgage Renewal Statement</h2>
  <p class="dear">Dear homeowner, your term ends soon. Here is your renewal offer.</p>
  <div class="row"><p class="field"><span class="lab">Balance at renewal</span><span class="val">$ ___,___</span></p><div></div></div>
  <div class="row tall"><p class="field"><span class="lab">Interest rate</span><span class="val" id="rate">___ %</span></p>${note('1', 'Ask for less. You may qualify for a lower rate.')}</div>
  <div class="row tall"><p class="field"><span class="lab"><span id="term">Term</span></span><span class="val">__ years</span></p>${note('2', 'You don’t have to stay with this lender.')}</div>
  <div class="row"><p class="field"><span class="lab">Payment frequency</span><span class="val">________</span></p><div></div></div>
  <div class="row tall"><p class="field"><span class="lab"><span id="fees">Charges or fees</span></span><span class="val">$ _____</span></p>${note('3', 'Switching? Ask the new lender to cover costs.')}</div>
  <div class="row tall"><p class="fine" id="auto">If we don’t hear from you by your maturity date, your mortgage will renew automatically.</p>${note('4', 'Do nothing and it may renew on its own.')}</div>
 </div>
 <svg class="marks under"></svg><svg class="marks over"></svg>
</div>
<script id="draws" type="application/json">[
 {"shape":"circle","sel":"#rate","pad":10},
 {"shape":"underline","sel":"#term"},
 {"shape":"circle","sel":"#fees","pad":8},
 {"shape":"bracket","sel":"#auto"}
]</script>
<script>window.HAND={seed:'byran-peters-02',pen:'marker',color:'${RED}',weight:5.2,wobble:1}</script>
<script src="${HANDJS}"></script></body></html>`;

// ---------- pass 2: the post ----------
const copy = {
  lead: 'Your renewal letter arrived?',
  headline: 'Check these <span id="four">4 lines</span><br>before you sign.',
  // Compliance: brokerage name via the logo badge, licence numbers via the footer image; full line in the caption.
};
const POST_CSS = `${FONTFACES}
*{margin:0;padding:0;box-sizing:border-box}
.slide{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#0E1A2E;--color-mark-ink:#E8484F}
.plate,.letter,.footer{position:absolute;display:block}
.plate{inset:0;width:${W}px;height:${H}px}
.letter{left:${paper.TL[0]}px;top:${paper.TL[1]}px;width:${LW}px;height:${LH}px;transform-origin:0 0;transform:rotate(${paper.angleDeg}deg);mix-blend-mode:multiply;opacity:.96}
.badge{position:absolute;left:64px;top:46px;background:#F6F2E9;border-radius:12px;padding:10px 16px 8px;box-shadow:0 6px 18px rgba(0,0,0,.28)}
.badge img{display:block;height:44px;width:auto}
.copy{position:absolute;left:64px;top:158px;width:930px}
.lead{font:italic 400 50px/1 News;color:#F3D2AE}
h1{font:900 104px/0.92 Archivo;font-variation-settings:'wdth' 68;text-transform:uppercase;letter-spacing:0;color:#F7F3EA;margin-top:14px}
h1 #four{white-space:nowrap;color:#FF6B6B}
.marks{position:absolute;inset:0;width:${W}px;height:${H}px;pointer-events:none}
.footer{left:0;bottom:0;width:${W}px;height:auto}`;
const postHTML = (letterPng) => `<!doctype html><html><head><meta charset="utf-8"><style>${POST_CSS}</style></head><body>
<div class="slide">
 <img class="plate" src="${U(path.join(EXP, 'plates/plate.png'))}" alt="">
 <img class="letter" src="${U(letterPng)}" alt="">
 <div class="badge"><img src="${U(kit.assets.logos[0])}" alt=""></div>
 <div class="copy"><p class="lead">${esc(copy.lead)}</p><h1>${copy.headline}</h1></div>
 <img class="footer" src="${U(kit.assets.footer)}" alt="">
 <svg class="marks under"></svg><svg class="marks over"></svg>
</div>
<script id="draws" type="application/json">[]</script>
<script>window.HAND={seed:'byran-peters-02h',pen:'marker',color:'#E8484F',wobble:1}</script>
<script src="${HANDJS}"></script></body></html>`;

// ---------- render ----------
for (const d of [OUT, QA, HTML]) fs.mkdirSync(d, { recursive: true });
const browser = await chromium.launch({ args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--allow-file-access-from-files'] });
const ready = async (pg) => {
  await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(() => Promise.all([...document.images].map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; }))));
  await pg.evaluate(() => window.HAND_RUN && window.HAND_RUN());
};
// pass 1
let pg = await browser.newPage({ viewport: { width: LW, height: LH }, deviceScaleFactor: 2 });
fs.writeFileSync(path.join(HTML, 'letter.html'), letterHTML);
await pg.goto(pathToFileURL(path.join(HTML, 'letter.html')).href); await ready(pg);
const letterBox = await pg.evaluate(() => { const b = document.querySelector('.pad').getBoundingClientRect(); return { bottom: b.bottom }; });
const letterPng = path.join(HTML, 'letter@2x.png');
await pg.screenshot({ path: letterPng, omitBackground: true }); await pg.close();
// pass 2
pg = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
fs.writeFileSync(path.join(HTML, 'post.html'), postHTML(letterPng));
await pg.goto(pathToFileURL(path.join(HTML, 'post.html')).href); await ready(pg);
const boxes = await pg.evaluate(() => ({
  footerTop: document.querySelector('.footer').getBoundingClientRect().top,
  items: [...document.querySelectorAll('.lead,h1,.badge')].map((e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return { sel: e.className || e.tagName, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom, size: parseFloat(cs.fontSize), color: cs.color, words: e.textContent.trim().split(/\s+/).filter(Boolean).length }; }),
}));
boxes.letterContentBottom = letterBox.bottom;
fs.writeFileSync(path.join(QA, 'boxes.json'), JSON.stringify(boxes, null, 1));
const png = path.join(HTML, 'post@2x.png'); await pg.screenshot({ path: png });
await browser.close();
await sharp(png).resize(W, H, { kernel: 'lanczos3' }).withIccProfile('srgb').jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(path.join(OUT, 'static.jpg'));
for (const b of boxes.items) console.log(`  ${b.sel.padEnd(6)} ${Math.round(b.size)}px [${Math.round(b.x0)},${Math.round(b.y0)} → ${Math.round(b.x1)},${Math.round(b.y1)}]`);
console.log('letter content bottom (letter px):', Math.round(letterBox.bottom), 'of', LH, '\nrendered ->', path.join(OUT, 'static.jpg'));
