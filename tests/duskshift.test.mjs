import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const pagePath = 'src/pages/projects/duskshift/DuskShift.js';

test('DuskShift page carries the write-up and links to GitHub', () => {
  assert.ok(existsSync(pagePath), `${pagePath} missing`);
  const page = readFileSync(pagePath, 'utf-8');
  assert.match(page, /ProjectHeader/);
  assert.match(page, /url="https:\/\/github\.com\/Zureor\/Duskshift"/);
  assert.match(page, /linkLabel="View on GitHub"/);
  for (const heading of [
    'The problem',
    'What DuskShift does',
    'Two processes, one exe',
    'Waiting without polling',
    'Switching the theme',
    'Changing the wallpaper, with a fade',
    'Rainmeter',
    'A native look',
    'Keeping your settings safe',
    'What it deliberately doesn',
    'Built with',
  ]) {
    assert.ok(page.includes(heading), `missing heading: ${heading}`);
  }
  assert.ok(
    page.includes(
      'github.com/Zureor/Duskshift#tip-slide-and-recolour-a-rainmeter-skin-with-the-theme'
    )
  );
  assert.ok(!page.includes('../README.md'));
  assert.ok(!page.includes('demo.webp'));
});

test('Other Projects links to the DuskShift page', () => {
  const other = readFileSync('src/pages/projects/github/github.js', 'utf-8');
  assert.match(other, /href="\/projects\/duskshift"/);
  assert.match(other, /DuskShift/);
});
