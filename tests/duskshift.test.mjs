import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const pagePath = 'src/pages/projects/duskshift/DuskShift.js';

// Headings in JSX: a section heading ends with </ProjectSectionHeading> (possibly
// after a line break), a sub-heading is <Sub>…</Sub>.
const sectionHeadings = [
  'The problem',
  'What DuskShift does',
  'How it works',
  'A native look',
  'Built with',
];
const subHeadings = [
  'Two processes, one exe',
  'Waiting without polling',
  'Switching the theme',
  'Changing the wallpaper, with a fade',
  'Rainmeter',
  'Keeping your settings safe',
];

test('DuskShift page carries the write-up and links to GitHub', () => {
  assert.ok(existsSync(pagePath), `${pagePath} missing`);
  const page = readFileSync(pagePath, 'utf-8');
  assert.match(page, /const repoUrl = 'https:\/\/github\.com\/Zureor\/Duskshift';/);
  assert.match(page, /url=\{repoUrl\}/);
  assert.match(page, /linkLabel="View on GitHub"/);
  assert.match(page, /title="DuskShift: Windows 11 Theme Switcher"/);
  for (const heading of sectionHeadings) {
    assert.match(
      page,
      new RegExp(`${heading}\\s*</ProjectSectionHeading>`),
      `missing section heading: ${heading}`
    );
  }
  for (const heading of subHeadings) {
    assert.ok(page.includes(`<Sub>${heading}</Sub>`), `missing sub-heading: ${heading}`);
  }
  assert.ok(
    page.includes(
      'github.com/Zureor/Duskshift#tip-slide-and-recolour-a-rainmeter-skin-with-the-theme'
    )
  );
  assert.ok(!page.includes('../README.md'));
  assert.ok(!page.includes('demo.webp'));
  assert.ok(!page.includes('deliberately'), 'the "doesn\'t do" section is cut');
  // Panels overlap back to front, like the Zahoor page.
  assert.match(page, /className=\{styles\.sidebarImages\}/);
});

test('DuskShift schema keeps the page URL and links the repo with sameAs', () => {
  const page = readFileSync(pagePath, 'utf-8');
  assert.ok(!/\burl: repoUrl/.test(page), 'schema url must stay the page URL');
  assert.match(page, /sameAs: repoUrl/);
});

test('long code names can wrap on narrow phones', () => {
  const css = readFileSync('src/pages/projects/duskshift/DuskShift.module.css', 'utf-8');
  const code = css.match(/\.code\s*\{[^}]*\}/)?.[0] ?? '';
  assert.match(code, /overflow-wrap:\s*anywhere/);
});

test('Other Projects links to DuskShift, between Matalan Tools Hub and CampusHub', () => {
  const other = readFileSync('src/pages/projects/github/github.js', 'utf-8');
  assert.match(other, /href="\/projects\/duskshift"/);
  assert.match(other, /assets\/duskshift\/icon\.webp/);
  assert.ok(
    !other.includes('assets/duskshift/panel-dark'),
    'use the icon, not a screenshot'
  );
  const tools = other.indexOf('>Matalan Tools Hub<');
  const dusk = other.indexOf('>DuskShift<');
  const campus = other.indexOf('>SEU CampusHub<');
  assert.ok(
    tools > -1 && dusk > tools && campus > dusk,
    'DuskShift section out of place'
  );
});

test('Other Projects search snippet fits and mentions DuskShift once', () => {
  const other = readFileSync('src/pages/projects/github/github.js', 'utf-8');
  const meta = other.match(/<Meta[\s\S]*?description="([^"]*)"/)?.[1] ?? '';
  assert.match(meta, /DuskShift/);
  assert.ok(meta.length <= 160, `meta description is ${meta.length} chars`);
  assert.ok((meta.match(/\bplus\b/g) ?? []).length <= 1, 'repeated "plus"');
});
