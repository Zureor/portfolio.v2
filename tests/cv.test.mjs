import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import * as career from '../src/data/career.js';
import { countPdfPages, renderCvHtml } from '../scripts/cv/template.mjs';

const html = renderCvHtml(career, { fontDir: 'x' });

test('CV template carries the right content and links', () => {
  assert.match(html, /Md\. Shoaib Rana/);
  assert.match(html, /href="https:\/\/ev1shoaib\.com\/?"/);
  assert.match(html, /href="mailto:ev1shoaib@gmail\.com"/);
  assert.match(html, /href="https:\/\/doi\.org\/10\.1109\/ICCSC71566\.2026\.11650312"/);
  assert.match(html, /href="https:\/\/github\.com\/Zureor"/);
  assert.match(
    html,
    /href="https:\/\/www\.linkedin\.com\/in\/md-shoaib-rana-28928b215\/?"/
  );
  assert.match(html, /Packaging Infrastructure System Developer/);
  assert.match(html, /PAC-D, Allport Cargo Services USA/);
  assert.match(html, /Published/);
  assert.doesNotMatch(html, /NotOnlyTV/i);
  assert.doesNotMatch(html, /Computer Science graduate/);
});

test('CV sections are in order', () => {
  const order = [
    'Profile',
    'Experience',
    'Selected Projects',
    'Publication',
    'Professional Affiliations',
    'Skills',
    'Education',
    'Certifications',
  ].map(s => html.indexOf(`>${s}<`));
  assert.ok(
    order.every(i => i >= 0),
    JSON.stringify(order)
  );
  assert.deepEqual(
    order,
    [...order].sort((a, b) => a - b)
  );
});

test('CV hides flagged items only', () => {
  const hidden = renderCvHtml(
    {
      ...career,
      cvHiddenSkills: ['Canva'],
      experience: career.experience.map(e =>
        e.id === 'gamex' ? { ...e, cv: false } : e
      ),
    },
    { fontDir: 'x' }
  );
  assert.doesNotMatch(hidden, /Canva/);
  assert.doesNotMatch(hidden, /GameX/);
  assert.match(hidden, /IT Bangladesh/);
});

test('CV escapes text', () => {
  const out = renderCvHtml({ ...career, summary: '<b>x</b> & y' }, { fontDir: 'x' });
  assert.match(out, /&lt;b&gt;x&lt;\/b&gt; &amp; y/);
});

const pdf = 'public/md-shoaib-rana-cv.pdf';
const fresh = statSync(pdf).mtimeMs >= statSync('src/data/career.js').mtimeMs;

test(
  'generated PDF is two text pages with links',
  { skip: !fresh && 'PDF older than data' },
  () => {
    const bytes = readFileSync(pdf, 'latin1');
    assert.equal(countPdfPages(bytes), 2);
    assert.match(bytes, /\/URI \(https:\/\/ev1shoaib\.com/);
    assert.match(bytes, /\/FontFile/);
  }
);
