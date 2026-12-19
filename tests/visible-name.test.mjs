import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('Person schema: visible name, ORCID and given/family name', () => {
  const meta = readFileSync('src/components/Meta/Meta.js', 'utf-8');
  assert.match(meta, /const name = 'Md\. Shoaib Rana';/);
  assert.match(meta, /https:\/\/orcid\.org\/0009-0003-4017-1920/);
  assert.match(meta, /givenName: 'Shoaib'/);
  assert.match(meta, /familyName: 'Rana'/);
});
