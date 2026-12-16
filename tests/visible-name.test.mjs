import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

// "Md" stays only on the CV, in its file names and in the hidden JSON-LD alternateName.
const allowed = [/alternateName/, /md-shoaib-rana/, /Md-Shoaib-Rana-CV\.pdf/];

// True when line i sits inside a multi-line `alternateName: [ ... ]` array.
const inAlternateName = (lines, i) => {
  for (let j = i; j >= 0; j--) {
    if (/alternateName:\s*\[/.test(lines[j])) return true;
    if (j < i && /\]/.test(lines[j])) return false;
  }
  return false;
};

const walk = dir =>
  readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

test('no visible "Md" before the name', () => {
  const files = [
    ...walk('src').filter(f => f.endsWith('.js') || f.endsWith('.mdx')),
    'public/humans.txt',
    'LICENSE',
    'PRODUCT.md',
  ];
  const hits = files.flatMap(file =>
    readFileSync(file, 'utf-8')
      .split('\n')
      .map((line, i, lines) => ({
        file,
        n: i + 1,
        line,
        inAlt: inAlternateName(lines, i),
      }))
      .filter(({ line, inAlt }) => !inAlt && /\bMd\.?\s+Shoaib/i.test(line))
      .filter(({ line }) => !allowed.some(re => re.test(line)))
      .map(({ file, n }) => `${file}:${n}`)
  );
  assert.deepEqual(hits, []);
});

test('Person schema carries ORCID and given/family name', () => {
  const meta = readFileSync('src/components/Meta/Meta.js', 'utf-8');
  assert.match(meta, /https:\/\/orcid\.org\/0009-0003-4017-1920/);
  assert.match(meta, /givenName: 'Shoaib'/);
  assert.match(meta, /familyName: 'Rana'/);
});
