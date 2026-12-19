import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const postPath = 'src/posts/claude-code-skills.mdx';

const repos = [
  'https://github.com/obra/superpowers',
  'https://github.com/dietrichgebert/ponytail',
  'https://github.com/juliusbrussee/caveman',
  'https://github.com/pbakaus/impeccable',
  'https://github.com/heydamir/unslop',
  'https://github.com/greensock/gsap-skills',
];

// Stop-slop: phrases and adverbs that make prose read as machine-written.
const banned = [
  'game-changer',
  'game changer',
  'delve',
  "in today's",
  "let's dive",
  'deep dive',
  "it's worth noting",
  'seamless',
  'unlock',
  "here's the thing",
  'at its core',
  'at the end of the day',
  'let that sink in',
  'make no mistake',
  'full stop',
  'really',
  'just',
  'literally',
  'genuinely',
  'honestly',
  'simply',
  'actually',
  'truly',
  'fundamentally',
  'crucially',
  'importantly',
  'interestingly',
];

test('post tables render inside a scroll box', () => {
  const md = readFileSync('src/layouts/Post/PostMarkdown.js', 'utf-8');
  // MDX 2 maps components only for markdown syntax, so posts write <Table> as JSX.
  assert.match(md, /^\s+Table,\r?$/m);
  assert.match(md, /styles\.tableWrap/);
});

test('skills article banner and placeholder exist', () => {
  assert.ok(existsSync('public/static/claude-code-skills.jpg'));
  assert.ok(existsSync('public/static/claude-code-skills-placeholder.jpg'));
});

test('skills article: metadata, links, structure, voice', () => {
  assert.ok(existsSync(postPath), `${postPath} missing`);
  const src = readFileSync(postPath, 'utf-8').replace(/\r\n/g, '\n');
  const [, front, body] = src.split(/^---$/m);

  assert.match(front, /^title: The 6 Best Claude Code Skills I Use$/m);
  const abstract = front.match(/^abstract: (.+)$/m)[1];
  assert.ok(abstract.length <= 160, `abstract is ${abstract.length} chars`);
  assert.match(abstract, /Claude Code skills/);
  assert.match(front, /^date: '2026-12-20'$/m);
  assert.match(front, /^banner: \/static\/claude-code-skills\.jpg$/m);

  for (const url of repos) assert.ok(body.toLowerCase().includes(url), `missing ${url}`);
  assert.match(body, /<Table>/);
  assert.match(body, /^## .*(FAQ|questions)/im);

  assert.ok(!body.includes('—'), 'em dash found');
  const lower = body.toLowerCase();
  for (const phrase of banned) {
    assert.ok(!new RegExp(`\\b${phrase}\\b`).test(lower), `banned phrase: ${phrase}`);
  }

  const words = body
    .replace(/<[^>]+>|```[\s\S]*?```/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  assert.ok(words.length >= 1700 && words.length <= 2600, `word count ${words.length}`);
});
