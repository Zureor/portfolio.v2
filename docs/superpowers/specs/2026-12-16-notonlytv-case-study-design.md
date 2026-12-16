# NotOnlyTV on the portfolio: card + case study

Date: 2026-12-16 · Status: awaiting owner approval

## Intent

Shoaib is job hunting. NotOnlyTV (https://notonlytv.ev1shoaib.com) is his strongest piece of shipped, independent work: a paid IPTV player that ships on several platforms. The portfolio should show it so that a recruiter or engineer comes away knowing what he built and how he thinks, and every claim holds up if they open the code or the app.

## Goals

- A homepage card in the first slot, above liminal.
- A case study page at `/projects/notonlytv`, built the same way as `/projects/liminal`.
- Every technical claim matches the code in `D:\Projects\Personal\NotOnlyTV\notonlytv`. That folder is the current repo (latest commit 2026-12-15). The WSL copy is older.

## Non-goals

- Selling the app. No pricing table on the portfolio; the live site has one.
- Any mention of an earlier project, fork or old account. Present NotOnlyTV as a fresh app (owner's decision).

## Anti-goals (a failure even if the page works)

- Speed claims without measured numbers ("lightning fast").
- Saying the Android or macOS apps run on Rust. Today the Rust core powers the Windows app; Android is Kotlin and macOS is Swift.
- Invented users, revenue, reviews or benchmarks. PRODUCT.md states that none exist.
- Reading like an IPTV sales pitch. The page states early that NotOnlyTV is only a player and the user brings their own subscription.

## Approaches considered

1. **Homepage card + full case study page** (chosen). This is the most work, but it shows engineering judgement, not only a finished product.
2. Card linking straight to the live site. Quick, but it has no engineering story, and recruiters land on a pricing page.
3. Case study page with no homepage card. Hides the strongest project.

## Facts to build from (checked in the repo)

- Platforms shipped: Android TV / Google TV and phone (one APK, Kotlin, Android Views, Media3 ExoPlayer, about 7,200 lines). macOS (SwiftUI, about 4,800 lines, released 1.0.1 with signed Sparkle updates). Windows (Tauri 2 + Rust core).
- Rust core `notonlytv-core` (Rust in `core/` and `windows/`, about 7,500 lines): `reqwest` with `rustls`, SQLite through `rusqlite`; modules for account, catalog, channels, EPG, entitlement, HTTP, plans, player rules.
- Architecture decision, recorded in `docs/STACK.md`: a shared Rust core plus native interfaces, not all-Rust. Reasons: platform video players give hardware decoding and 4K/HDR; Rust UI toolkits barely support TV remote focus; the real bottleneck is catalogue size and network, which the core handles once for every platform.
- Scale: the reference account has about 55,000 live channels, 200,000 movies and 47,000 series.
- TV sign-in: the TV shows a short code; the user types it at `/tv` on a signed-in phone or computer (Supabase Edge Function `tv-code`). The IPTV login is stored on the NotOnlyTV account, not typed into each TV.
- Backend: Supabase (auth, database, Edge Functions: `iptv-login`, `tv-code`, `me`, `create-invoice`, `nowpayments-ipn`, `premium-reminder`). Static website. Owner admin page with stats and charts.
- Remote-first interface: every action reachable with D-pad, OK and Back.
- No analytics or telemetry of its own.

## Page outline

1. **Intro**: one definitional sentence (what it is, who it is for, the platforms), then "only a player, bring your own subscription". Matches the GEO style on the `fix/geo-citability` branch.
2. **Signing in a TV without a keyboard**: the short-code flow and why the IPTV login lives on the account.
3. **Catalogues of 300,000 items**: the scale problem and how the core handles it (streaming parse, SQLite cache). The builder states only what the code does today.
4. **One Rust core, native interfaces**: the STACK.md decision and its reasons. What runs on the core today (Windows) and what moves onto it next (Android, Apple, via UniFFI), labelled as planned.
5. **Built for the remote**: D-pad focus, sofa-distance readability, plain wording for empty, off-air and failed states.
6. **Running it solo**: accounts, payments, admin page, reminder emails, in-app updates.
7. **Try it**: one link to the live site, plus the platforms.

## Owner inputs needed before the build

- Screenshots: TV home or guide, the TV sign-in code screen, the website `/tv` page, and one desktop app screen. They are not in the repo.
- Card image for the homepage `ProjectSummary`. If none is supplied, the builder uses one of the screenshots.
- Performance numbers, if any are wanted (for example, first catalogue load or search time on a named device). Without measured numbers, the page makes no speed claims.

## Left to the builder

- Exact copy, within the facts above. Check each claim against the code before writing it.
- Layout details inside the liminal pattern (`ProjectSection`, alternating light bands), meta tags and structured data matching the other project pages.
- Work on a new branch `feat/notonlytv-case-study` from `fix/geo-citability`, because the GEO commit the liminal pattern uses is not on `main` yet.
