# Contact page redesign and matching social icons

Date: 2026-12-16 · Status: awaiting owner approval · Size: small change

## Intent

Shoaib is job hunting, and the contact page looks dated. A recruiter should be able to reach him whichever way they prefer (email, CV, LinkedIn, the form) from one screen, without waiting on intro animations. The social icons across the site should look like one set.

## Goals

- Two-column contact page. Left: heading "Let's talk", one line on availability and location, the email address with a copy button, a "Download CV" button for `/md-shoaib-rana-cv.pdf`, and one row of icon-only social links. Right: the existing Formspree form (email, message, send), unchanged in behaviour.
- Columns stack on narrow screens (form below the details).
- Content is visible on load: no long staggered intro delays.
- Every social icon on the site comes from one set: Font Awesome 6 brands via `react-icons/fa6` (already installed), filled glyphs in `currentColor`.
- Homepage cards all use the text-then-laptop layout (done: `alternate` removed in `Home.js`).

## Non-goals

- No new form backend, no captcha, no new dependency.
- No change to the success state ("Message Sent") beyond matching the new layout.

## Anti-goals

- Icons that ignore the theme (today's hard-coded `stroke: #000`).
- Social lists that disagree between the contact page, navbar and structured data.

## Approaches considered

1. **Two columns: details and form** (chosen). Every way to reach him on one screen.
2. No form, email and CV only. Least code, but loses visitors who won't open a mail app.
3. Restyle the single column. Smallest change, keeps the shape that looks dated.

## Decisions

- Social accounts: GitHub, LinkedIn, X, Instagram, Facebook. Pinterest is dropped. Twitter becomes X (same URL, `x.com/evanahmedshoaib`).
- Icons: `components/Icon` keeps its API (`<Icon icon="github" />`); the social entries map to `FaGithub`, `FaXTwitter`, `FaFacebook`, `FaInstagram` and `FaLinkedin` from `react-icons/fa6`. Font Awesome rather than Simple Icons, because Simple Icons no longer includes LinkedIn and one set is the point. The old SVG files for these are deleted. Navbar and footer pick the change up automatically.
- `navData.js` `socialLinks` becomes the one list; the contact page renders from it instead of hard-coding buttons. The navbar keeps showing it too.
- Structured data `sameAs` (in `Meta`) is aligned to the same list.

## Owner check before shipping

- Email shown: `ev1shoaib@gmail.com` (from `package.json`).
- Availability line: "Open to developer and data roles. Based in Dhaka, Bangladesh." No reply-time promise unless you want one.

## Left to the builder

Spacing, type sizes and the copy-button feedback ("Copied"), within the site's existing tokens and `Button` component.
