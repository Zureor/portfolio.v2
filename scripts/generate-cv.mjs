// Prints the CV (public/md-shoaib-rana-cv.pdf) from src/data/career.js.
// Runs before `next build`; exits non-zero, failing the build, if the CV is not exactly 2 pages.
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer';
import { countPdfPages, renderCvHtml } from './cv/template.mjs';

const root = new URL('../', import.meta.url);
const out = fileURLToPath(new URL('public/md-shoaib-rana-cv.pdf', root));
const fontDir = new URL('src/assets/fonts', root).href;
const PAGES = 2;

const career = await import(
  pathToFileURL(fileURLToPath(new URL('src/data/career.js', root))).href
);
const html = renderCvHtml(career, { fontDir });

// The footer renders outside the page's CSS and can't load the page's fonts.
const footerTemplate = `<div style="font-family:Arial,sans-serif;font-size:6.5pt;text-transform:uppercase;color:#5c5c5c;width:100%;padding:0 14mm;display:flex;justify-content:space-between;-webkit-print-color-adjust:exact;">
<span>Md. Shoaib Rana · CV</span><span>Page <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

const browser = await puppeteer.launch({
  headless: true,
  args: ['--allow-file-access-from-files'],
  protocolTimeout: 90_000,
});
try {
  const page = await browser.newPage();
  // Fail the build rather than hang it.
  page.setDefaultTimeout(30_000);
  const step = name => process.env.CV_DEBUG && console.log(`cv: ${name}`);
  // A file:// base lets the page load the local fonts.
  step('goto');
  await page.goto(pathToFileURL(fileURLToPath(new URL('scripts/cv/', root))).href);
  step('setContent');
  await page.setContent(html, { waitUntil: 'load' });
  step('fonts');
  await page.evaluate(() => document.fonts.ready);
  const missing = await page.evaluate(() =>
    [...document.fonts].filter(f => f.status !== 'loaded').map(f => f.weight)
  );
  if (missing.length)
    throw new Error(`CV fonts failed to load: weights ${missing.join(', ')}`);

  if (process.env.CV_DEBUG) {
    await page.emulateMediaType('print');
    // A4 width minus the 16mm side margins in cv.css.
    await page.setViewport({ width: Math.round(((210 - 28) * 96) / 25.4), height: 800 });
    const mm = await page.evaluate(() => (document.body.scrollHeight * 25.4) / 96);
    console.log(
      `cv: content ${mm.toFixed(0)}mm; two pages hold ${2 * (297 - 12 - 14)}mm`
    );
  }
  step('pdf');
  await page.pdf({
    timeout: 60_000,
    path: out,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate,
    tagged: true,
  });
} finally {
  await browser.close();
}

const pages = countPdfPages(readFileSync(out, 'latin1'));
if (pages !== PAGES) {
  console.error(
    `CV is ${pages} pages; it must be ${PAGES}. Hide items in src/data/career.js (cvHiddenSkills, cv: false).`
  );
  process.exit(1);
}
console.log(`CV written: ${out} (${pages} pages)`);
