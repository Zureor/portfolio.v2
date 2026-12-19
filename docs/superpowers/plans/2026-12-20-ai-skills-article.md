# Claude Code Skills Article Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish `/articles/claude-code-skills`, a post of about 2,000 words on the six Claude Code skills Shoaib uses.

**Architecture:**
- One new MDX post plus a banner image made with sharp.
- Posts are bundled with mdx-bundler and no remark-gfm, so markdown tables don't parse. The comparison table is written as JSX, and `table`/`th`/`td` get a small style in PostMarkdown.

**Tech Stack:** Next.js 16 pages router, mdx-bundler, CSS modules, sharp, `node --test`.

**Spec:** docs/superpowers/specs/2026-12-20-ai-skills-article-design.md

## Global Constraints
- **Title:** `6 Claude Code Skills I Actually Use`. Meta appends " – Md. Shoaib Rana", 53 characters in all.
- **Abstract:** 160 characters or fewer. It contains "Claude Code skills".
- **Date:** `'2026-12-20'`.
- **Banner:** `/static/claude-code-skills.jpg`, plus `-placeholder.jpg`.
- **Repo links:** each of the six linked once, by its exact GitHub URL.
- **Stats:**
  - Stars as of December 2026: Superpowers 340k, Ponytail 216k, Impeccable 128k, Caveman 127k, Unslop 31k, GSAP skills 20k.
  - Licenses: MIT, MIT, Apache-2.0, Apache-2.0, CC-BY-4.0, MIT.
- **Prose:**
  - No em dashes.
  - None of the stop-slop banned phrases ("game-changer", "delve", "in today's", "let's dive", "it's worth noting", "seamless", "unlock").
  - First-person claims only from the spec's list of uses in this repo.

## Review Focus
1. **Table on mobile (375 px).** It must scroll inside its own box, not the page. Checked in the browser in Task 2.
2. **Inline code in headings or long install lines on mobile.** Must not overflow. Checked in the browser.
3. **The OG image generator with a long title.** The build must not throw. Checked by `next build`.
4. **Reading time.** Should show about 9–11 minutes. Checked in the browser.
5. **The article list.** The new post appears and is not featured. Checked in the browser.

---

### Task 1: Table support and banner

**Files:**
- Modify: `src/layouts/Post/PostMarkdown.js` (add `table`, `th`, `td` to `postMarkdown`)
- Modify: `src/layouts/Post/PostMarkdown.module.css` (`.tableWrap` with `overflow-x: auto`, `.table`, `.th`, `.td`)
- Create: `public/static/claude-code-skills.jpg` (1920×1080, typographic, site palette) and `claude-code-skills-placeholder.jpg` (64 px wide, q60)
- Test: `tests/claude-code-skills.test.mjs`

- [ ] **Step 1: Write the failing test.** `postMarkdown maps table` reads PostMarkdown.js and asserts `table:`, `th:`, `td:` keys and the `tableWrap` class. `banner files exist` checks both JPGs with `fs.existsSync`.
- [ ] **Step 2:** `npm test` → FAIL on both.
- [ ] **Step 3:** Implement the table wrapper. Generate the banner from an SVG with sharp, in a script kept in the scratchpad.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat(articles): table styles for posts; banner for skills article`.

### Task 2: The article

**Files:**
- Create: `src/posts/claude-code-skills.mdx`
- Test: `tests/claude-code-skills.test.mjs` (extend)

- [ ] **Step 1: Write the failing test.** `skills article` parses the frontmatter and asserts:
  - the title equals the constraint and the abstract is 160 characters or fewer and includes "Claude Code skills";
  - all six GitHub URLs are present;
  - it has a `<table` and a `## FAQ`-style H2;
  - there is no `—` character and no banned phrase (case-insensitive);
  - the word count is between 1,700 and 2,600.
- [ ] **Step 2:** `npm test` → FAIL (file missing).
- [ ] **Step 3:** Write the post. Sections:
  1. intro
  2. how I pick a skill
  3. workflow H2: Superpowers, Ponytail, Caveman (each an H3 opening with a 40–60-word answer, an install line, when to use it, and my use)
  4. design H2: Impeccable, Unslop, GSAP skills
  5. how they stack, with DuskShift as the example
  6. the comparison table
  7. FAQ
  8. closing

  Install commands and the claims about each repo come from its README.
- [ ] **Step 4:** `npm test` → PASS. Run eslint and prettier on the changed JS. Run `npx next build --webpack` → success.
- [ ] **Step 5:** Check in the browser at 1440 and 375 px against the Review Focus items.
- [ ] **Step 6:** Commit `feat(articles): 6 Claude Code skills I actually use`, push the branch, and open a PR.
