# Portfolio Update Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the copy clean-up, NotOnlyTV features and owl background, the refreshed Other Projects page, and animated social icons.

**Architecture:** Edits to existing Next.js pages-router pages and CSS modules. One new dependency (`react-useanimations`) wrapped in one small component used by the Navbar and the contact page.

**Tech Stack:** Next.js 16, React 19, CSS modules with postcss custom media.

**Spec:** `docs/superpowers/specs/2026-12-17-portfolio-update-design.md`

## Global Constraints
- Never mention Renuzu. No real IPTV channel or provider names.
- PAC-D tools: purpose, features, impact only. No repo links, stack, server, auth, database or deployment details.
- Keep fonts, cyan accent, slide-up entrance, square social buttons.
- Copy edits change wording only, never facts or numbers.

## Review Focus
- Reduced motion: animated icons and owl drift must stay still under `prefers-reduced-motion: reduce`.
- Keyboard: social links animate on focus and keep their `aria-label`.
- SSR: `react-useanimations` uses lottie and `window`; it must not break the static build (load client-only).
- Light theme: icons follow `currentColor` (lottie `strokeColor`) in both themes.
- Mobile 390px: features tiles and owl background cause no horizontal overflow.

---

### Task 1: Animated social icons
**Files:** Create `src/components/SocialIcon/SocialIcon.js`, `index.js`. Modify `src/components/Navbar/Navbar.js`, `navData.js`, `src/pages/contact/Contact.js`. `package.json`.
**Interfaces:** Produces `SocialIcon({ icon: 'github'|'linkedin'|'x'|'instagram'|'facebook', size?: number, className? })`, animates while its closest link is hovered or focused.
- [ ] `npm i react-useanimations`
- [ ] Build `SocialIcon` with `UseAnimations` (`strokeColor="currentColor"`), client-only via `next/dynamic` with `ssr:false`, falling back to the existing `Icon` on the server and under reduced motion.
- [ ] Swap `Icon` for `SocialIcon` in Navbar socials and contact socials.
- [ ] Verify: `npm run build` compiles; hover/focus plays in the browser pane; dark and light.
- [ ] Commit `feat: animated social icons in the sidebar and contact page`.

### Task 2: NotOnlyTV
**Files:** `src/pages/projects/notonlytv/NotOnlyTV.js`, `NotOnlyTV.module.css`.
- [ ] Delete the "Running it solo" section.
- [ ] Add a Features section after the hero text: four tiles (Movies & series, Live TV with a guide, Reminders, Every screen) and one comparison line, per spec §2.
- [ ] Move the owl to a faint `aria-hidden` background behind the header; remove the inline mascot figure.
- [ ] Verify build, 1440 and 390, both themes. Commit `feat(notonlytv): features section and owl background`.

### Task 3: Other Projects and Zahoor
**Files:** `src/pages/projects/github/github.js`, `github.module.css`, `src/pages/projects/zahoor/Zahoor.js`, unused images in `src/assets/projects/`, new `src/assets/projects/matalan-*`.
- [ ] Remove liminal block, Perfume, Monty, old Portfolio, InvenTrack; delete their images.
- [ ] Capture Matalan Tools Hub screenshots (label generator, price calculator) at 1600px, webp plus placeholder jpg.
- [ ] Add the Matalan Tools Hub row first. Primark and Matalan Supply Report rows wait for Shoaib's screenshots.
- [ ] Zahoor: past-tense framing on the case study header, meta and its Other Projects row.
- [ ] Update page description/meta. Verify, commit `feat(projects): refresh Other Projects; Zahoor as an archived case study`.

### Task 4: Copy clean-up
**Files:** the eight pages in spec §1, `src/posts/Exploring-Advanced-Concepts.mdx`, `src/posts/ai-article.mdx`, `src/layouts/Home/Profile.js`.
- [ ] Run `/stop-slop` over each page's prose. Wording only.
- [ ] Verify build, ESLint, Stylelint. Commit `chore(copy): remove AI writing patterns`.

### Task 5: Final check
- [ ] `npm run build`, lint, overflow script at 1440 and 390 for all pages, captures in both themes.
