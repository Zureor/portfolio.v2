# DuskShift on the portfolio: short design

**Status:** approved by Shoaib, 2026-12-19.

## Why

Shoaib built DuskShift (https://github.com/Zureor/Duskshift), a Rust tray app for Windows 11, because he needed it himself. He wants it on the portfolio. It shows things the site doesn't show yet: a second language (Rust), close attention to memory and CPU, and a finished product anyone can install. He wrote the page copy himself (`docs/superpowers/specs/2026-12-19-duskshift-copy.md`).

- **Goal:** a visitor on Other Projects sees DuskShift and can read the full story on its own page.
- **Non-goals:** a homepage slot; a CV entry (the CV stays at two pages).
- **Anti-goal:** making a side project look like the main work. It sits below the PAC-D work tools.

## Approaches

1. **A short section on Other Projects that links to GitHub.** It's the smallest change, but it throws away most of Shoaib's write-up.
2. **A short section on Other Projects that links to its own page, `/projects/duskshift`.** **Chosen.** It follows the Zahoor pattern, and the write-up gets room.
3. **A homepage case study.** Rejected: it makes a small side project look bigger than it is and pushes the work projects down.

## Design

**Other Projects (`src/pages/projects/github/github.js`):**
- Add a section after Matalan Tools Hub and before SEU CampusHub, with the heading "DuskShift" and two short paragraphs:
  - **Why:** three tools for one job, and the need to stay light next to Docker and code editors.
  - **What:** it switches at sunset, on a schedule or with one click; idles at about 0.6 MB; works offline; needs no admin rights; written in Rust.
- Add a "View project" button linking to `/projects/duskshift`, and the dark settings-panel image.
- Add "a Windows theme switcher written in Rust" to the page's meta description.

**New page `src/pages/projects/duskshift/`:**
- Built like `zahoor/`: an `index.page.js` re-export, `DuskShift.js`, and a CSS module only if needed.
- **Header:**
  - Title "DuskShift".
  - The description is the README tagline plus one line.
  - Roles: "Rust", "Win32", "Interface Design".
  - A GitHub button, if `ProjectHeader` takes a link (Zahoor's doesn't; use the `url`/`linkLabel` props if they exist, otherwise put a Button in the first section).
- **Body:** Shoaib's sections in his order: The problem, What DuskShift does, How it works (its subsections), What it deliberately doesn't do, Built with.
  - Keep his words, apart from these changes:
    - The README link points to `https://github.com/Zureor/Duskshift#tip-slide-and-recolour-a-rainmeter-skin-with-the-theme`.
    - Bullet lists and the small table become short paragraphs or lists, using whatever the project layout offers.
    - Code names (`duskshift.exe`, `--settings`, `settings.toml`, `IActiveDesktop`) stay in `<code>`.
- **Images** (copied from the repo's `docs/images/` into `src/assets/duskshift/`, as webp plus a placeholder like the other assets):
  - `panel-dark.png` and `panel-light.png` next to "A native look".
  - `menu-light.png` and `menu-dark.png` near the tray-menu text.
  - The 3 MB animated `demo.webp` is left out: too heavy for the page.
- **Meta:** title "DuskShift: Windows 11 Theme Switcher"; a CreativeWork schema like Zahoor's.
- **Sitemap:** add `https://ev1shoaib.com/projects/duskshift/` to `public/sitemap.xml`.

## Left to the builder

- Image sizes and the placeholder format, matching the existing assets.
- Where each image sits within its section.
- Light and dark section alternation.
