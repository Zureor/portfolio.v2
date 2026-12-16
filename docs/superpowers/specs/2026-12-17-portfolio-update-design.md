# Portfolio update: copy clean-up, NotOnlyTV features, Other Projects refresh, animated socials

## Why
Shoaib is job hunting (recruiters and freelance clients equally). The portfolio should read like a person wrote it, lead with real work for real businesses (PAC-D, Primark, Matalan), and drop anything that looks unfinished or works against that.

## Constraints (carried from PRODUCT.md and earlier sessions)
- Never mention Renuzu. No real IPTV channel or provider names.
- Keep the site fonts, cyan accent, slide-up entrance and square social buttons.
- PAC-D tools are internal: describe purpose, features and impact only. No repo links, no stack, server, auth, database or deployment details.
- No testimonials, no invented figures.

## 1. Copy clean-up (`/stop-slop`)
Pages: `/projects/notonlytv`, `/projects/carton-connect`, `/projects/liminal`, `/projects/campushub`, `/projects/zahoor`, `/projects/github`, `/articles/Exploring-Advanced-Concepts`, `/articles/ai-article`, and the homepage Greetings section (`src/layouts/Home/Profile.js`).
Rule: wording only. Facts, numbers, headings' meaning and links stay.

## 2. NotOnlyTV
- Remove the "Running it solo" section (backend, payments, admin page, auto-update text). The settings screenshot above it stays.
- Add a features section, approach A (picked): four tiles, then one comparison line.
  - Movies & series: browse and play the provider's films and series.
  - Live TV with a guide: channels with what's on now and next.
  - Reminders: get a reminder before a programme in the guide starts. *(Assumption, confirm.)*
  - Every screen: Android TV / Google TV, macOS, Windows.
  - Why it's different: more polished than the usual IPTV players and still quick on old Android TV boxes. Backed by what the page already shows (Rust core, streamed parsing, 300,000-item catalogues cached on disk). No competitor named.
- Mascot: a large, faint owl behind the page header, `aria-hidden`, slight scroll drift, still under reduced motion. The inline owl figure in "Built for the remote" is removed so the owl appears once.

## 3. Zahoor
Reframe in past tense: an online store designed and built for Zahoor, a Bangladeshi fashion boutique, live through 2024; the business has since closed and the page is an archived case study. Applies to the case study header/meta and its Other Projects row.

## 4. Other Projects (`/projects/github`)
- Remove: liminal feature block (homepage card stays), Perfume Sales Dashboard, Monty Expense Tracker, old Portfolio Website, InvenTrack. Delete their now-unused image assets.
- Keep: SEU CampusHub, Zahoor, Student Dashboard, University Library Management System.
- Add, as image rows in the existing alternating style, placed first:
  1. **Primark Compliance Report Generator** (PAC-D internal). Monthly supplier compliance reports for Primark's packaging programme, about 150 suppliers across Bangladesh, China, Turkey, Morocco, India, Pakistan, Sri Lanka, Vietnam and others. Story: Excel, then Power BI (automating reports was a hassle), then Python, now a web dashboard that builds per-supplier PDFs, a summary workbook and KPI report, and emails suppliers automatically.
  2. **Matalan Carton Supply Report** (PAC-D internal). v1 replaced spreadsheet macros with a local app; v2 is a shared web app: import shipment trackers, fix supplier data, keep rebate rates, reconcile against eBiz orders, and produce print-ready Excel and PDF reports.
  3. **Matalan Tools Hub** (PAC-D). Label Generator (shipping/carton labels with live preview, PDF export) and Carton Price Calculator (supplier, carton type, flute and dimensions to a price). Links to the live tools are fine since they're public.
- Images: Shoaib sends screenshots with dummy data for 1 and 2. I capture 3 from the live site. Rows ship as soon as images exist; until then they're held, not shipped text-only.
- Excluded: manhwa-paperback (copyright and adult-source risk).
- Update the page description and meta to match the new list.

## 5. Animated social icons
- Add `react-useanimations` (3.1.1, React ≥18 peer).
- Animations: `github`, `linkedin`, `twitterX`, `instagram`, `facebook`.
- Used in the Navbar socials (`src/components/Navbar`) and the contact page socials. Same size and colour (`currentColor`) as now; play on hover and keyboard focus; static under `prefers-reduced-motion`. Links keep their accessible labels.
- Font Awesome icons stay wherever socials appear elsewhere.

## Approaches considered
- Features: A, tiles now (picked) vs B, a screenshot row per feature (needs new Windows captures).
- PAC-D tools: image rows on Other Projects (picked) vs text-only vs homepage card + case study.
- Manhwa extension: left out (picked) vs neutral description with adult sources removed.

## Left to the builder
Exact tile copy, owl size/opacity, order of kept rows, icon hover wiring.

## Done when
Build, ESLint and Stylelint pass; no horizontal overflow at 1440 and 390; pages checked in dark and light at desktop and mobile.
