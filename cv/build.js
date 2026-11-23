// Builds the CV PDFs (needs Playwright + Chromium). Run from the repo root: node cv/build.js
//   cv/cv.html    -> Andre_Viollaz_CV.pdf     (English)
//   cv/cv.es.html -> Andre_Viollaz_CV_ES.pdf  (Spanish)
// The site serves the one matching its current language.
const { chromium } = require('playwright');
const path = require('path');

const builds = [
  ['cv.html', 'Andre_Viollaz_CV.pdf'],
  ['cv.es.html', 'Andre_Viollaz_CV_ES.pdf'],
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [src, out] of builds) {
    await page.goto('file://' + path.join(__dirname, src));
    await page.pdf({ path: path.join(__dirname, '..', out), format: 'A4', printBackground: true, preferCSSPageSize: true });
  }
  await browser.close();
})();
