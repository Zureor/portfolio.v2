# NotOnlyTV Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add NotOnlyTV to the portfolio as the first homepage card and a case study page at `/projects/notonlytv`.

**Architecture:** One new page folder copied from the liminal pattern (`layouts/Project` components, a CSS module), one new asset folder, and one new `ProjectSummary` entry at the top of `src/layouts/Home/Home.js`. The sitemap picks the page up automatically from `src/pages`.

**Tech Stack:** Next.js 16 (pages router, `*.page.js`), React 19, CSS modules, `sharp` (already installed) for image conversion.

**Spec:** `docs/superpowers/specs/2026-12-16-notonlytv-case-study-design.md`

## Global Constraints

- Branch `feat/notonlytv-case-study` from `fix/geo-citability`, not from `main`. Commit `729a597` (GEO bylines and definitional intros, which the liminal pattern now uses) is not on `main` yet. The uncommitted changes on `fix/geo-citability` are line endings only; leave them alone.
- No mention anywhere of rustTV, a fork, an earlier project or the Renuzu account.
- No speed claims ("fast", "instant", "lightning") unless the owner supplies a measured number with device and condition.
- Never say the Android or macOS apps run on the Rust core. Today the Rust core runs the Windows app; Android and Apple moving onto it is planned (NotOnlyTV `docs/ROADMAP.md` Phase 3).
- No user counts, revenue, reviews or benchmarks. None exist (NotOnlyTV `PRODUCT.md`, "Evidence on Hand").
- No pricing on the portfolio. One link to https://notonlytv.ev1shoaib.com is enough.
- State in the intro, in plain words, that NotOnlyTV is only a player and the viewer brings their own IPTV subscription.
- Fire TV is named only if the owner confirms it is tested; the NotOnlyTV roadmap still lists it as Phase 4, and no commit mentions it.
- Source of truth for facts: `D:\Projects\Personal\NotOnlyTV\notonlytv` (latest commit 2026-12-15). Ignore the WSL copy; it is older.

## Review Focus

1. **A claim the code does not back.** Each technical sentence must map to a file in the NotOnlyTV repo. Task 2 Step 1 builds that map and Step 4 checks the page against it.
2. **The homepage horizontal scroll with six panels.** `panelWidth()` divides by `track.children.length`, so it should adapt, but the scroll-to-panel and the visibility observer must reach the new card and the last one. Task 3 Step 3 checks both ends at a desktop width.
3. **Narrow screens and reduced motion.** At 375 px and with `prefers-reduced-motion`, the card stacks vertically and the case study images do not overflow. Task 2 Step 5 and Task 3 Step 3 check this.
4. **Missing or broken images.** A wrong import path fails the build; a wrong placeholder shows a blank box. `npm run build` in each task catches the first; the browser check catches the second.
5. **Structured data that claims too much.** The `Meta` schema must not include `offers`, ratings or download counts. Task 2 Step 4 reads the rendered JSON-LD.

---

### Task 1: Image assets

Blocked on the owner. Ask for these PNG screenshots, saved to `D:\Projects\Personal\Portfolio project\.notonlytv-raw\` (do not commit that folder):

- `tv-home.png`: the TV app home or guide grid.
- `tv-code.png`: the TV sign-in screen that shows the short code.
- `web-tv.png`: the website `/tv` page where the code is typed.
- `desktop.png`: one screen of the macOS or Windows app.

**Files:**
- Create: `src/assets/notonlytv/{tv-home,tv-code,web-tv,desktop}.webp` (2000 px wide), `...-sm.webp` (1000 px wide), `...-placeholder.jpg` (32 px wide). Same sizes as `src/assets/carton-connect/signin-desktop*`.

- [ ] **Step 1: Convert with sharp**

Run once per file from the repo root, for example:
```bash
node -e "const s=require('sharp'),n=process.argv[1],i='.notonlytv-raw/'+n+'.png',o='src/assets/notonlytv/'+n;Promise.all([s(i).resize(2000).webp({quality:82}).toFile(o+'.webp'),s(i).resize(1000).webp({quality:82}).toFile(o+'-sm.webp'),s(i).resize(32).jpeg({quality:60}).toFile(o+'-placeholder.jpg')])" tv-home
```
Expected: three files per screenshot in `src/assets/notonlytv/`. Do not upscale: if a source is narrower than 2000 px, use its own width for the large file.

- [ ] **Step 2: Commit**

```bash
git add src/assets/notonlytv
git commit -m "feat(notonlytv): case study screenshots"
```

### Task 2: Case study page

**Files:**
- Create: `src/pages/projects/notonlytv/index.page.js` containing `export { NotOnlyTV as default } from './NotOnlyTV';`
- Create: `src/pages/projects/notonlytv/NotOnlyTV.js`
- Create: `src/pages/projects/notonlytv/NotOnlyTV.module.css` (copy only the classes used from `Liminal.module.css`, plus `.screenshot` from `CartonConnect.module.css`)

**Interfaces:**
- Consumes: Task 1 asset paths `assets/notonlytv/<name>.webp`, `<name>-sm.webp`, `<name>-placeholder.jpg`.
- Produces: the route `/projects/notonlytv` (Task 3 links to it).

- [ ] **Step 1: Build the fact map**

Before writing copy, read these files in the NotOnlyTV repo and note the values each section uses:

| Section | Read |
|---|---|
| Intro | `PRODUCT.md`, `README.md` |
| TV sign-in | `supabase/functions/tv-code/handler.ts` (`CODE_TTL_SEC`, `POLL_INTERVAL_SEC`, `newCode`, `normalizeCode`) |
| Credentials | `supabase/functions/_shared/crypto.ts` (AES-256-GCM, key in the `IPTV_ENC_KEY` secret), `supabase/functions/iptv-login/handler.ts` (password checked, encrypted, never returned) |
| Catalogue scale | `PRODUCT.md` "Operating Context" (about 55,000 live channels, 200,000 movies, 47,000 series on the reference account), `core/src/provider/parse.rs` (serde `Visitor` streaming parse), `core/src/catalog/db.rs` (SQLite via `rusqlite`) |
| Rust core | `docs/STACK.md` §2 "Why not all-Rust", `core/Cargo.toml`, `windows/src-tauri/src/commands.rs` (uses `notonlytv_core::account`, `catalog`, `channels`) |
| Remote-first | `PRODUCT.md` "Product Principles", `DESIGN.md` |
| Running it solo | `supabase/functions/*` names, `supabase/migrations/*`, the admin page commits (2026-12-14), Sparkle updates in `mac/` |

Do not use FTS5: the core does not use it yet. Do not quote a Rust test count.

- [ ] **Step 2: Write `NotOnlyTV.js`**

Follow `src/pages/projects/liminal/Liminal.js` exactly in structure. Fixed values:
- `title = 'NotOnlyTV'`
- `description`: one definitional sentence, for example: "NotOnlyTV is an IPTV player for Android TV, Google TV, macOS and Windows, built around a shared Rust core and native interfaces. It plays the viewer's own IPTV subscription and provides no channels."
- `roles = ['Android TV', 'Rust', 'Supabase']`
- `ProjectHeader` `url="https://notonlytv.ev1shoaib.com"`, `linkLabel="Visit site"`.
- `Meta` schema: `'@type': 'SoftwareApplication'`, `name`, `description`, `applicationCategory: 'MultimediaApplication'`, `operatingSystem: 'Android TV, Google TV, macOS, Windows'`, `url`, `author: { '@id': \`${process.env.NEXT_PUBLIC_WEBSITE_URL}/#person\` }`. No `offers`, no `aggregateRating`.
- Sections, in order, alternating plain and `light`: "Only a player" (with `tv-home` screenshot via `ProjectImage`), "Signing in a TV without a keyboard" (`tv-code` and `web-tv`), "Catalogues of 300,000 items", "One Rust core, native interfaces" (`desktop`; use a "Working now" / "Still ahead" status group like liminal's "Where it stands": Windows on the core now, Android and Apple next), "Built for the remote", "Running it solo", "Try it" (`Button` to the live site, label "Visit NotOnlyTV").
- `sizes` for screenshots: reuse `wideSizes` from `CartonConnect.js`.

- [ ] **Step 3: Lint and build**

Run: `npm run lint` then `npm run build`
Expected: no errors; build output lists `/projects/notonlytv`.

- [ ] **Step 4: Check claims and structured data**

Start the dev server with the preview tool, open `/projects/notonlytv`, and:
- Read the page text and tick every technical sentence against the Step 1 map. Remove any sentence without a source.
- Read the JSON-LD (`document.querySelector('script[type="application/ld+json"]').textContent`). Expected: `SoftwareApplication`, no `offers` or `aggregateRating`.
- Search the page text for "fork", "rustTV", "fast", "instant", "lightning". Expected: no matches.

- [ ] **Step 5: Check narrow and reduced-motion layouts**

Resize to 375 × 812 and screenshot each section; then emulate reduced motion. Expected: no horizontal overflow, images scale, text readable.

- [ ] **Step 6: Commit**

```bash
git add src/pages/projects/notonlytv
git commit -m "feat(notonlytv): case study page"
```

### Task 3: Homepage card in the first slot

**Files:**
- Modify: `src/layouts/Home/Home.js` (imports at top, refs near line 40, `sections` array near line 50, track near line 180)

**Interfaces:**
- Consumes: `/projects/notonlytv` from Task 2; `assets/notonlytv/tv-home*` from Task 1.

- [ ] **Step 1: Add the card**

- Import `tv-home.webp`, `tv-home-sm.webp`, `tv-home-placeholder.jpg` as `notonlytvTexture`, `notonlytvTextureSmall`, `notonlytvTexturePlaceholder`.
- Add `const projectSix = useRef();` and add it to `sections`.
- Insert a `ProjectSummary` before Carton Connect: `id="project-1"`, `index={1}`, `title="NotOnlyTV"`, `description="An IPTV player for Android TV, macOS and Windows, with a shared Rust core, TV sign-in by short code and encrypted account storage. Only a player: viewers bring their own subscription."`, `buttonText="View project"`, `buttonLink="/projects/notonlytv"`, `model={{ type: 'laptop', alt: 'NotOnlyTV home screen on a TV', textures: [{ srcSet: [notonlytvTextureSmall, notonlytvTexture], placeholder: notonlytvTexturePlaceholder }] }}`.
- Renumber the rest: ids `project-2`…`project-6`, `index` 2…6, and flip `alternate` so it stays on every even card (2, 4, 6). Reassign the refs so each card keeps a distinct ref.

- [ ] **Step 2: Lint and build**

Run: `npm run lint` then `npm run build`
Expected: no errors.

- [ ] **Step 3: Check the homepage in the browser**

At 1440 × 900: scroll from the intro through all six cards to the profile section. Expected: NotOnlyTV appears first, each card's laptop model shows its texture when it comes into view, and the scroll reaches "Other Projects" and the profile section. At 375 × 812 and with reduced motion: cards stack vertically and the NotOnlyTV card links to `/projects/notonlytv`. Check the console for errors.

- [ ] **Step 4: Commit**

```bash
git add src/layouts/Home/Home.js
git commit -m "feat(home): NotOnlyTV as the first project"
```

### Task 4: Spec and plan docs

- [ ] **Step 1: Commit the docs**

```bash
git add docs/superpowers/specs/2026-12-16-notonlytv-case-study-design.md docs/superpowers/plans/2026-12-16-notonlytv-case-study.md
git commit -m "docs: NotOnlyTV case study design and plan"
```
