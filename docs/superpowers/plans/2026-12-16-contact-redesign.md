# Contact Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Two-column contact page and one matching set of social icons across the site.

**Architecture:** `components/Icon` maps the social names to `react-icons/fa6` components, so every `<Icon icon="github" />` caller (navbar, contact page) changes at once. `navData.js` `socialLinks` is the single list the navbar and contact page both render. The contact page keeps its Formspree submit logic and its success state; only the layout and entrance animation change.

**Tech Stack:** Next.js 16, React 19, CSS modules, `react-icons` 5 (installed).

**Spec:** `docs/superpowers/specs/2026-12-16-contact-redesign-design.md`

## Global Constraints

- No new dependencies.
- Accounts, in this order: GitHub, LinkedIn, X (`https://x.com/evanahmedshoaib`), Instagram, Facebook. No Pinterest.
- Email shown: `ev1shoaib@gmail.com`. CV: `/md-shoaib-rana-cv.pdf`. Availability line: "Open to developer and data roles. Based in Dhaka, Bangladesh."
- Icons fill with `currentColor`, 24 px, same as the old SVGs.

## Review Focus

1. **Dark and light theme:** icons and the copy button follow the text colour in both. Checked in the browser step.
2. **Clipboard unavailable** (insecure context or denied): the copy button must not throw; the email stays selectable text and a `mailto:` link.
3. **Form errors and success:** a failed send still shows the error message; a successful send still swaps to "Message Sent".
4. **Narrow screens (375 px):** columns stack, details first, no horizontal overflow.
5. **Icon-only links:** each has an `aria-label` naming the account.

---

### Task 1: Icons and the social list

**Files:**
- Modify: `src/components/Icon/Icon.js` (import `FaGithub, FaXTwitter, FaFacebook, FaInstagram, FaLinkedin` from `react-icons/fa6`; map `github`, `x`, `facebook`, `instagram`, `linkedin`; remove `twitter`, `pinterest`, and the old imports)
- Delete: `src/components/Icon/svg/{github,twitter,facebook,instagram,linkedin,pinterest}.svg`
- Modify: `src/components/Navbar/navData.js` (`socialLinks` in the order above, with `x` replacing nothing: add X and Instagram)
- Modify: `src/components/Meta/Meta.js` `sameAs` to the same five URLs (X as `https://x.com/evanahmedshoaib`)

- [ ] **Step 1:** Make the edits. Pass `size="24"` where the map wraps the Font Awesome components so sizing matches the old SVGs.
- [ ] **Step 2:** `npm run build`. Expected: compiles; no import of a deleted SVG remains (`grep -rn "svg/\(twitter\|pinterest\)" src` returns nothing).

### Task 2: Contact page layout

**Files:**
- Modify: `src/pages/contact/Contact.js`, `src/pages/contact/Contact.module.css`

- [ ] **Step 1:** Left column: `Heading` "Let's talk", the availability line, the email as a `mailto:` link plus a copy button (`navigator.clipboard?.writeText`, label switches to "Copied" for 2 s, caught errors ignored), a secondary `Button` with `download` to the CV, then the icon row from `socialLinks` (`<a aria-label={label} target="_blank" rel="noopener noreferrer">`). Right column: the existing form fields, error block and send button. Remove `DecoderText`, `Divider` and the per-field delay styles; one short fade-in for the whole page.
- [ ] **Step 2:** CSS grid: two columns above `--mediaTablet`, one column below. Delete the classes the new markup no longer uses.
- [ ] **Step 3:** `npm run lint` and `npm run build`. Expected: no new errors.
- [ ] **Step 4:** Browser at 1440 × 900 and 375 × 812, dark and light: both columns visible on load, icons match, copy works, submitting with an empty message is blocked by `required`.

### Task 3: Commit

- [ ] `git add` the files above plus `src/layouts/Home/Home.js` and both docs; one commit per task.
