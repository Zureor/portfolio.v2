# Name Search and CV Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make "Shoaib Rana" the visible name across the site, and generate a two-page, text-based CV from the same career data the About page renders.

**Architecture:**
- Career facts move out of `AboutMe.js` into an ES module, `src/data/career.js`.
- The About page imports it. So does a Node script, `scripts/generate-cv.js`, which renders an HTML CV and prints it to PDF with Puppeteer.
- The script runs before `next build`, so the deployed CV always matches the data.
- Name and metadata changes are plain edits to existing components.

**Tech Stack:** Next.js 16 (pages router, webpack), React 19, Node 22 (`.nvmrc`), Puppeteer 25, `node:test` for tests (the repo has no test runner, so none is added).

**Spec:** `docs/superpowers/specs/2026-12-17-name-search-design.md`

## Global Constraints

- **The visible name is "Shoaib Rana"** on the site and in metadata.
  - "Md" appears only on the CV, in the CV's path and download name, and in the JSON-LD `alternateName`.
- **CV file:** the path stays `public/md-shoaib-rana-cv.pdf`; the download name stays `Md-Shoaib-Rana-CV.pdf`; the CV heading reads "MD. SHOAIB RANA".
- **Employer:** always "PAC-D, Allport Cargo Services USA", never "PACD".
- **Summary text, final and verbatim:** "Systems developer who builds internal tools, live dashboards and reporting automation, taking each system from requirements to production on PostgreSQL and AWS. Background in business intelligence and data analytics, with published research in explainable machine learning."
- **The summary never contains** a count of years, an employer name or a project name.
- **NotOnlyTV never appears on the CV.**
- **CV length:** exactly 2 A4 pages. Fit by hiding items, in this order:
  1. The skills Canva, Cinema 4D, Unreal Engine, Photoshop & Lightroom.
  2. Then the GameX and IT Bangladesh roles.

  Never fork wording, and never set body type smaller than 9.5pt (the old CV's size).
- **CV text** stays real text, with clickable links.
- **ORCID:** `https://orcid.org/0009-0003-4017-1920`.
- **Homepage title:** `Shoaib Rana – Systems Developer & Data Analyst`. Other pages use `Page – Shoaib Rana`.
- **Greeting's first sentence:** "I'm Shoaib, a systems developer who builds the internal tools a business runs on."
- **Branching:** work on branch `feat/name-search`, not `main`.

## Review Focus

1. **A CV that overflows to page 3 when someone adds a bullet later.** The build should fail loudly rather than ship 3 pages. Covered by the page-count assertion in Task 3, which runs inside `npm run build`.
2. **"Md" creeping back into visible copy.** Covered by the source scan test in Task 2.
3. **The About page losing content during the data move:** a section silently empty because a renamed export comes through as `undefined`. Covered by the data-shape test in Task 1 and the browser check in Task 1.
4. **Netlify build without Chrome cached.** Puppeteer's `postinstall` downloads Chrome into `node_modules/.cache/puppeteer` (`.puppeteerrc.cjs`), the same path the article OG images already rely on. Task 3 verifies with a clean `npm run build`.
5. **Fonts missing in the PDF,** which falls back to a system font and changes the length. Covered by the `/FontFile` assertion in Task 3, plus a visual check of the rendered PDF.

---

### Task 0: Branch and commit the design

- [ ] **Step 1:** Run `git checkout -b feat/name-search`.
- [ ] **Step 2:** Commit the spec and this plan.

```bash
git add docs/superpowers/specs/2026-12-17-name-search-design.md docs/superpowers/plans/2026-12-17-name-search.md
git commit -m "docs: design and plan for name search and CV refresh"
```

### Task 1: Shared career data, read by the About page

**Files:**
- Create: `src/data/career.js`
- Create: `tests/career.test.mjs`
- Modify: `src/pages/about_me/AboutMe.js`
  - Lines 51–63: `description`, `profile`
  - Lines 72–343: data arrays
  - The publication block, around line 660
- Modify: `package.json`: set `"test": "node --test tests/"`

**Interfaces:**
- Produces, as ES module named exports from `src/data/career.js`:
  - `summary: string`
  - `contact: { email, phone, location, web, github, linkedin }`: display strings
  - `experience`: the same shape as today, plus an optional `cv: false`
  - `publication`: the same shape, plus `orcid`
  - `affiliation`
  - `skillGroups: { id, name, items: string[] }[]`
  - `cvHiddenSkills: string[]`
  - `education`
  - `certifications`
  - `selectedProjects: { id, title, line, url }[]`
- The About page keeps its own icon map. `skillIcons`, `toLogos` and `snapshot` stay in `AboutMe.js`.

- [ ] **Step 1: Write the failing test** `tests/career.test.mjs` (`node:test` plus `node:assert`; import with a relative path):

```js
test('summary is the approved text', () => assert.equal(summary, 'Systems developer who builds internal tools, live dashboards and reporting automation, taking each system from requirements to production on PostgreSQL and AWS. Background in business intelligence and data analytics, with published research in explainable machine learning.'));
test('summary has no years, employer or project', () => { assert.doesNotMatch(summary, /\d|PAC-?D|Carton|Primark/); });
test('no PACD spelling', () => assert.doesNotMatch(JSON.stringify(experience), /PACD/));
test('current role first', () => assert.equal(experience[0].role, 'Packaging Infrastructure System Developer'));
test('coordinator dates', () => assert.equal(experience[1].period, '06/2025 - 09/2026'));
test('paper published with ORCID', () => { assert.equal(publication.status, 'Published'); assert.equal(publication.orcid, 'https://orcid.org/0009-0003-4017-1920'); });
test('no NotOnlyTV in CV projects', () => assert.ok(!selectedProjects.some(p => /notonlytv/i.test(p.id + p.title + p.url))));
test('selected projects are Carton Connect and liminal', () => assert.deepEqual(selectedProjects.map(p => p.id), ['carton-connect', 'liminal']));
test('every hidden skill exists', () => { const all = skillGroups.flatMap(g => g.items); cvHiddenSkills.forEach(s => assert.ok(all.includes(s), s)); });
test('every section non-empty', () => [experience, skillGroups, education, certifications].forEach(a => assert.ok(a.length > 0)));
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, because `src/data/career.js` doesn't exist.

- [ ] **Step 3: Create `src/data/career.js`.**
  - Move the arrays over from `AboutMe.js` verbatim, then apply the spec's fixes:
    - `org: 'PAC-D, Allport Cargo Services USA'`
    - `publication.status: 'Published'`
    - add `publication.orcid`
  - `cvHiddenSkills` starts empty. Task 3 fills it only if the CV overflows.
  - `selectedProjects` entries:
    - **Carton Connect:** URL `https://ev1shoaib.com/projects/carton-connect/`. The line comes from the case-study description ("The carton ordering and supply portal for Primark's export carton programme, built solo and load-tested against ten million order lines.").
    - **liminal:** URL `https://ev1shoaib.com/projects/liminal/`. The line comes from its homepage description.
  - `contact`:
    - email `ev1shoaib@gmail.com`
    - phone `+880 1601 269544`
    - location `Gulshan, Dhaka, Bangladesh`
    - web `ev1shoaib.com`
    - github `github.com/Zureor`
    - linkedin `linkedin.com/in/md-shoaib-rana-28928b215`

- [ ] **Step 4:** Run `npm test`. Expected: all pass.

- [ ] **Step 5: Switch `AboutMe.js` to the shared data.**
  - Import from `data/career` (`jsconfig.json` sets the base URL to `src`; confirm). Delete the moved arrays.
  - `description` = the first sentence of `summary`.
  - `profile` = `[summary, <the existing generative-AI paragraph unchanged>]`.
  - After the DOI line in the publication block, add `<p className={styles.paperVenue}>ORCID <Link href={publication.orcid}>0009-0003-4017-1920</Link></p>`.

- [ ] **Step 6: Verify in the browser.**
  - Run `npm run lint`. Expected: no errors.
  - Start the preview, open `/about_me/` and check each section renders: Experience (6 roles, PAC-D, the new role first), the Publication reading "Published" with the ORCID link, Skills, Education, Certifications and the affiliation.
  - No console errors.

- [ ] **Step 7: Commit.**

```bash
git add src/data/career.js tests/career.test.mjs src/pages/about_me/AboutMe.js package.json
git commit -m "refactor(about): move career data to a shared module; new summary, PAC-D, published paper, ORCID"
```

### Task 2: "Shoaib Rana" across the site, metadata and greeting

**Files:**
- Modify: `src/components/Meta/Meta.js`
  - Line 5: `name`
  - The `person` object
  - `titleText`
- Modify: `src/layouts/Home/Home.js:153-157` (Meta title and description)
- Modify: `src/layouts/Home/Intro.js:92`
- Modify: `src/layouts/Home/Profile.js:38`
- Modify: `src/layouts/Post/Post.js:92`
- Modify: `src/pages/contact/Contact.js:90`
- Modify: `LICENSE:3`, `public/humans.txt:13`, `PRODUCT.md:11`
- Create: `tests/visible-name.test.mjs`

**Interfaces:**
- Consumes: `summary` from Task 1, for the homepage meta description (its first sentence).
- Produces: a new `Meta` prop, `nameFirst?: boolean`. When true, `titleText` is `${name} – ${title}`.

- [ ] **Step 1: Write the failing test** `tests/visible-name.test.mjs`. Walk `src/**/*.js` and `public/humans.txt`, LICENSE and PRODUCT.md with `fs` (no globby needed). For each line matching `/\bMd\.?\s+Shoaib/i`, fail unless the line also matches one of these allowed patterns:
  - `alternateName`
  - `'Md. Shoaib Rana'` or `'Md Shoaib Rana'` inside the `alternateName` array
  - `md-shoaib-rana`
  - `Md-Shoaib-Rana-CV.pdf`

  Also skip `scripts/cv/` entirely, since the CV keeps "Md".

  Add a second test that reads `src/components/Meta/Meta.js` and asserts it contains `https://orcid.org/0009-0003-4017-1920`, `givenName: 'Shoaib'` and `familyName: 'Rana'`.

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, listing `Meta.js:5`, `Intro.js:92`, `Post.js:92`, `Home.js:155`, `Contact.js:90`, LICENSE, humans.txt and PRODUCT.md.

- [ ] **Step 3: Edit `Meta.js`.**
  - `name = 'Shoaib Rana'`.
  - In `person`, set `alternateName: ['Md. Shoaib Rana', 'Md Shoaib Rana', 'Shoaib', 'evanahmedshoaib', 'Zureor']`.
  - Add `givenName: 'Shoaib'`, `familyName: 'Rana'` and `image: \`${siteUrl}/static/avatar.jpg\`` (confirm this is the profile photo; if not, use the About-page photo copied into `public/static/`).
  - Append the ORCID URL to `sameAs`.
  - Add the `nameFirst` prop.

- [ ] **Step 4: Edit the visible copy.**
  - **Home Meta:** `nameFirst`, `title="Systems Developer & Data Analyst"`, description = the first sentence of `summary`.
  - **`Intro.js`:** `text="Shoaib Rana"`.
  - **`Profile.js`:** the first sentence becomes the greeting from Global Constraints. The rest of the paragraph stays.
  - **`Post.js`:** "Shoaib Rana".
  - **Contact description:** "Contact Shoaib Rana about…".
  - **LICENSE, humans.txt, PRODUCT.md:** "Shoaib Rana". In PRODUCT.md, leave the CV path line as it is.

- [ ] **Step 5:** Run `npm test` and `npm run lint`. Expected: all pass.

- [ ] **Step 6: Verify in the browser.**
  - The homepage tab title reads `Shoaib Rana – Systems Developer & Data Analyst`.
  - The H1 decodes to "Shoaib Rana", and the greeting opens with the new sentence.
  - An article page shows "By Shoaib Rana".
  - In the JSON-LD (`document.querySelector('script[type="application/ld+json"]')`), the Person has the new `name`, `alternateName`, `givenName`, `familyName`, `image` and ORCID `sameAs`.

- [ ] **Step 7: Commit.**

```bash
git add -A src LICENSE public/humans.txt PRODUCT.md tests/visible-name.test.mjs
git commit -m "feat(seo): show the name as Shoaib Rana; Person schema adds ORCID, given/family name and image"
```

### Task 3: Generated two-page CV

**Files:**
- Create: `scripts/cv/template.mjs`: `renderCvHtml(data, { fontDir }) => string`, a pure function
- Create: `scripts/cv/cv.css`
- Create: `scripts/generate-cv.mjs`: imports `src/data/career.js`, writes the HTML to a temp file, prints `public/md-shoaib-rana-cv.pdf`, and asserts the page count
- Create: `tests/cv.test.mjs`
- Modify: `package.json` scripts:
  - `"cv": "node scripts/generate-cv.mjs"`
  - `"build": "node scripts/generate-cv.mjs && next build --webpack"`
- Modify: `eslint.config.mjs` only if it doesn't already lint `.mjs` under `scripts`
- Replace: `public/md-shoaib-rana-cv.pdf`

**Interfaces:**
- Consumes: every export of `src/data/career.js` (Task 1).
- Produces: `renderCvHtml(data: CareerModule, opts: { fontDir: string }): string`.
  - It filters out `experience` items with `cv === false` and `cvHiddenSkills`.
  - Sections, in order: Profile, Experience, Selected Projects, Publication, Professional Affiliations, Skills, Education, Certifications.

- [ ] **Step 1: Write the failing test** `tests/cv.test.mjs`. The template assertions run against `renderCvHtml(await import('../src/data/career.js'), { fontDir: 'x' })`:

```js
assert.match(html, /Md\. Shoaib Rana/);                       // heading text; uppercase comes from CSS
assert.match(html, /href="https:\/\/ev1shoaib\.com\/?"/);
assert.match(html, /href="mailto:ev1shoaib@gmail\.com"/);
assert.match(html, /href="https:\/\/doi\.org\/10\.1109\/ICCSC71566\.2026\.11650312"/);
assert.match(html, /href="https:\/\/github\.com\/Zureor"/);
assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/md-shoaib-rana-28928b215\/?"/);
assert.match(html, /Packaging Infrastructure System Developer/);
assert.match(html, /PAC-D, Allport Cargo Services USA/);
assert.match(html, /Published/);
assert.doesNotMatch(html, /NotOnlyTV/i);
assert.doesNotMatch(html, /Computer Science graduate/);
// order of section labels
const order = ['Profile','Experience','Selected Projects','Publication','Professional Affiliations','Skills','Education','Certifications'].map(s => html.indexOf(`>${s}<`));
assert.deepEqual(order, [...order].sort((a,b)=>a-b)); assert.ok(order.every(i => i >= 0));
```

  The PDF test is skipped unless `public/md-shoaib-rana-cv.pdf` is newer than `src/data/career.js`. It reads the file as latin1 and checks:
  - The count of `/Type /Page` objects not followed by `s` is 2.
  - It contains `/URI (https://ev1shoaib.com`.
  - It contains `/FontFile`, which shows the fonts are embedded.
  - It doesn't contain `/Subtype /Image` across a whole page, which would mean the text is real and not rasterised.

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, because `scripts/cv/template.mjs` doesn't exist.

- [ ] **Step 3: Implement `renderCvHtml` and `cv.css`.** Recreate the old CV's layout (see the spec, §3):
  - A4 page, about 18mm margins.
  - The two-line heavy name block.
  - The four-column contact strip: EMAIL, PHONE, LOCATION, WEB (`ev1shoaib.com`, `github.com/Zureor`, LinkedIn).
  - Thick black rules between sections.
  - Left-column letter-spaced section labels and dates.
  - Role titles in bold.
  - Org lines in olive `#7a7424`, uppercase, letter-spaced.
  - Bullets as em dashes.
  - Body 9.5–10pt.
  - Page-2 running header: "MD. SHOAIB RANA" on the left and "PAGE 2 / 2" on the right.
  - Fonts: `@font-face` pointing at `file://` URLs for `src/assets/fonts/gotham-{book,medium,bold}.woff2`.
  - Avoid page breaks inside a role (`break-inside: avoid`).
  - Escape all text and URLs with a small `esc()` helper.

- [ ] **Step 4: Implement `scripts/generate-cv.mjs`.**
  - Launch Puppeteer and `setContent` the HTML (`waitUntil: 'networkidle0'`), then `await document.fonts.ready`.
  - Print with `page.pdf({ path, format: 'A4', printBackground: true, displayHeaderFooter: false, tagged: true })`.
  - Set the PDF title through `<title>Md. Shoaib Rana – CV</title>`.
  - Then count pages from the written bytes, as the test does. If the count isn't 2, print the count and `process.exit(1)`.

- [ ] **Step 5:** Run `npm run cv`, then `npm test`. Expected: exit 0, and all tests pass. If it exits 1 with 3 pages:
  - Set `cvHiddenSkills` to `['Canva', 'Cinema 4D', 'Unreal Engine', 'Photoshop & Lightroom']` and rerun.
  - Only if it's still over 2 pages, add `cv: false` to the `gamex` and `itbd` experience entries.
  - Never shrink the type or edit wording.

- [ ] **Step 6: Visual check.**
  - Read `public/md-shoaib-rana-cv.pdf` with the Read tool and compare it against the old CV's layout.
  - Two pages, nothing clipped, no orphaned section label at the foot of page 1.
  - Text is selectable: in the browser pane, open `/md-shoaib-rana-cv.pdf` from the preview and confirm the links work.

- [ ] **Step 7: Verify the build.** Run `npm run build`. Expected: the CV generates first and `next build` completes. A deliberately broken template (temporarily throw in `renderCvHtml`) makes the build fail. Revert that.

- [ ] **Step 8: Commit.**

```bash
git add scripts/cv scripts/generate-cv.mjs tests/cv.test.mjs package.json public/md-shoaib-rana-cv.pdf src/data/career.js eslint.config.mjs
git commit -m "feat(cv): generate a two-page text CV from the shared career data at build"
```

### Task 4: Indexing fixes

Needs Shoaib's input: the URL list from Search Console → Pages → each reason → Export. The coverage zip has counts only.

**Files:** to be decided from the URL list. Likely candidates: `scripts/generate-sitemap.js`, `public/_redirects`, `src/pages/404/`.

- [ ] **Step 1:** Ask Shoaib for the exported URL lists for "Soft 404", "Page with redirect" and "Crawled – currently not indexed".
- [ ] **Step 2:** Run `npm run build`, then compare `public/sitemap.xml` with the URL list.
  - Every sitemap URL returns 200 on the live site with a trailing slash. Check each with `curl -sI`.
  - No sitemap URL redirects.
- [ ] **Step 3: Fix only what the list shows.**
  - Soft 404: the page needs real content, or a 404/410, or removal from the sitemap.
  - Redirect: remove it from the sitemap and fix internal links to point at the final URL.
- [ ] **Step 4:** Commit with a message naming each URL fixed.

The 7 "Discovered – not indexed" URLs need no code change. They get requested in GSC (checklist item 4).

### Task 5: Shoaib's off-site checklist

**Files:** Create `docs/superpowers/specs/2026-12-17-name-search-checklist.md`.

- [ ] **Step 1:** Write the checklist from spec §9 as checkbox items, in order: LinkedIn, the other socials, ORCID, the search consoles, resending the CV, and the 4–6 week check. Keep the exact values (ORCID iD, DOI, the "keep the LinkedIn URL" warning).
- [ ] **Step 2:** Commit with `docs: off-site checklist for name search`.
