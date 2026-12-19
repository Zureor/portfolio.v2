# DuskShift Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a DuskShift section to Other Projects that links to a new `/projects/duskshift` page carrying Shoaib's write-up.

**Architecture:** The new page copies the `zahoor/` pattern: an `index.page.js` re-export and a `DuskShift.js` built from the `layouts/Project` components. The images come from the DuskShift repo and are converted to webp with a placeholder, using the `sharp` package the project already has. The build's `scripts/generate-sitemap.js` adds the new route to the sitemap automatically.

**Tech Stack:** Next.js 16 pages router, React 19, CSS modules, sharp, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-19-duskshift-page-design.md`. The copy is `docs/superpowers/specs/2026-12-19-duskshift-copy.md`.

## Global Constraints

- Use Shoaib's copy word for word, except for these changes:
  - Markdown lists and the table become project-layout markup.
  - Code names go in `<code>`.
  - The README link becomes `https://github.com/Zureor/Duskshift#tip-slide-and-recolour-a-rainmeter-skin-with-the-theme`.
- Apostrophes in JSX are written `&#8217;`, as in `github.js`.
- Keep DuskShift off the CV and off the homepage.
- Leave out `demo.webp` (3 MB).
- Add no new dependencies.

## Review Focus

- **Narrow screens:** the menu and panel images (about 300 px wide) must not stretch or overflow on mobile.
- **Image alt text:** every image describes what it shows.
- **External links** use `rel="noopener noreferrer"` where the project's Link or Button components don't already add it.

---

### Task 1: Images

**Files:**
- Create: `src/assets/duskshift/{panel-dark,panel-light,menu-dark,menu-light}.webp` and a `-placeholder.jpg` for each.

- [ ] Download the four PNGs from `https://raw.githubusercontent.com/Zureor/Duskshift/main/docs/images/` to the scratchpad. That's Shoaib's own repo, the source he pointed to.
- [ ] Convert each one with sharp:
  - Keep the full size as webp at quality 90.
  - Make the placeholder a 20 px wide jpg at quality 60, matching the existing placeholders' size class.
- [ ] Run `ls src/assets/duskshift`. Expected: 8 files.

### Task 2: The page

**Files:**
- Create: `src/pages/projects/duskshift/index.page.js` (`export { DuskShift as default } from './DuskShift';`)
- Create: `src/pages/projects/duskshift/DuskShift.js`
- Create: `src/pages/projects/duskshift/DuskShift.module.css`, only for the side-by-side image pair.
- Test: `tests/duskshift.test.mjs`

- [ ] **Write the failing test.** `tests/duskshift.test.mjs` reads the files as text and asserts:
  - `DuskShift.js` contains `ProjectHeader`, `url="https://github.com/Zureor/Duskshift"` and `linkLabel="View on GitHub"`.
  - It contains each section heading: `The problem`, `What DuskShift does`, `Two processes, one exe`, `Waiting without polling`, `Switching the theme`, `Changing the wallpaper, with a fade`, `Rainmeter`, `A native look`, `Keeping your settings safe`, `What it deliberately doesn`, `Built with`.
  - It contains `github.com/Zureor/Duskshift#tip-slide-and-recolour-a-rainmeter-skin-with-the-theme`, and does not contain `../README.md`.
  - It does not contain `demo.webp`.
  - `src/pages/projects/github/github.js` contains `href="/projects/duskshift"` and `DuskShift`.
- [ ] Run `node --test tests/duskshift.test.mjs`. Expected: FAIL, because the file doesn't exist.
- [ ] **Build `DuskShift.js`.**
  - **Meta:**
    - title `DuskShift: Windows 11 Theme Switcher`
    - description: "DuskShift, a Rust tray app I built for Windows 11: it switches the theme, wallpaper and Rainmeter skins at sunset, on a schedule or with one click, and idles at about 0.6 MB of RAM."
    - CreativeWork schema like Zahoor's.
  - **`ProjectHeader`:**
    - title `DuskShift`
    - description "Light by day, dark by night. A tiny Windows 11 tray app I built because I needed it: it switches the theme, wallpaper and Rainmeter skins together."
    - roles `['Rust', 'Win32', 'Interface Design']`
    - `url` and `linkLabel` as in the test.
  - **Sections:** one `ProjectSection` per H2 of the copy, alternating `light`. "How it works" is one section with its H3s as sub-headings inside it.
  - **The four-figure table** ("What DuskShift does") becomes a short list.
  - **Images:**
    - the panel pair (dark and light) side by side under "A native look"
    - the menu pair under "Two processes, one exe"
- [ ] **Add the DuskShift section to `github.js`.**
  - It goes after Matalan Tools Hub and before SEU CampusHub, with `light` set to keep the alternation; flip the sections after it if needed.
  - Two paragraphs:
    1. "Switching Windows between light and dark took three tools: one for the theme, one for the wallpaper, and Rainmeter by hand. I wanted one, light enough to run next to Docker and my code editors, so I built it."
    2. "It switches at sunset, on a schedule or with one click, idles at about 0.6 MB of RAM, works offline and never needs admin rights. Written in Rust."
  - A "View project" Button to `/projects/duskshift`, and the `panel-dark` image.
  - Meta description: add ", a Windows theme switcher written in Rust" after "a grades dashboard".
- [ ] Run `npm test`. Expected: every test passes, including the new ones.
- [ ] Run `npm run build`. Expected:
  - The CV builds at 2 pages, and `next build` lists `/projects/duskshift`.
  - `git diff public/sitemap.xml` shows the new URL.
- [ ] **Check it in the running dev server.**
  - `curl -s localhost:3000/projects/duskshift/` returns HTML containing `DuskShift` and `View on GitHub`.
  - The Other Projects page contains `/projects/duskshift`.
- [ ] Commit (`feat(projects): DuskShift section and project page`), together with the spec, the copy and this plan.
