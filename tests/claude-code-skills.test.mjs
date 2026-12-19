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

test('skills article banner and placeholder exist', () => {
  assert.ok(existsSync('public/static/claude-code-skills.jpg'));
  assert.ok(existsSync('public/static/claude-code-skills-placeholder.jpg'));
});

test('skills article: metadata, links, structure, voice', () => {
  assert.ok(existsSync(postPath), `${postPath} missing`);
  const src = readFileSync(postPath, 'utf-8').replace(/\r\n/g, '\n');
  const [, front, body] = src.split(/^---$/m);

  assert.match(front, /^title: My Favourite Claude Code Skills Right Now$/m);
  const abstract = front.match(/^abstract: (.+)$/m)[1];
  assert.ok(abstract.length <= 160, `abstract is ${abstract.length} chars`);
  assert.match(abstract, /Claude Code skills/);
  assert.match(front, /^date: '2026-12-20'$/m);
  assert.match(front, /^banner: \/static\/claude-code-skills\.jpg$/m);

  for (const url of repos) assert.ok(body.toLowerCase().includes(url), `missing ${url}`);
  // A personal post, not a report: no tables, no FAQ, no explaining what a skill is.
  assert.ok(
    !/<table|<Table|^## .*(FAQ|questions)|what is a (claude code )?skill/im.test(body)
  );

  assert.ok(!body.includes('—'), 'em dash found');
  const lower = body.toLowerCase();
  for (const phrase of banned) {
    assert.ok(!new RegExp(`\\b${phrase}\\b`).test(lower), `banned phrase: ${phrase}`);
  }

  const words = body
    .replace(/<[^>]+>|```[\s\S]*?```/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  assert.ok(words.length >= 1100 && words.length <= 2000, `word count ${words.length}`);
});
