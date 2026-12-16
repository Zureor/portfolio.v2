# Name search and CV refresh

## Intent

Recruiters and clients who have seen Shoaib's CV or LinkedIn search his name to learn more. When they do, on Google, Bing or an AI assistant (ChatGPT, Gemini, Claude, Copilot), ev1shoaib.com should be the first result or the source the assistant cites.

The CV is where most of those people start, and today it works against that:

- Its text is drawn as outlines, so links can't be clicked and neither applicant-tracking systems nor Google can read it.
- It points to the old `ev1shoaib.netlify.app` address.
- It's missing his current role.
- It still calls the paper "Accepted".
- It opens with "Computer Science graduate", which undersells someone with years of professional work.

The site's About page has newer, better details, and the two sources have drifted apart.

## Goals

- **Main search goal:** own "Shoaib Rana": the site first, his LinkedIn second.
  - It's harder than "Md. Shoaib Rana" would have been. A Pakistani politician (Wikipedia), a cricketer (ESPNcricinfo) and a musician share the name.
  - The near-term marker is "Shoaib Rana developer" and "Shoaib Rana PAC-D".
- AI assistants should be able to say who he is: name, role, employer and the link to the site.
- **One source of truth for career facts.** The About page and the CV are built from the same data file, so updating a job once updates both.
- **The CV is a real PDF:** selectable text, clickable links, readable by applicant-tracking systems, and current.

## Non-goals and anti-goals

- **Non-goal:** ranking for plain "Shoaib".
- **Non-goal:** outranking LinkedIn at any cost. LinkedIn in second place, pointing back to the site, is fine.
- **Anti-goal:** "Md" visible anywhere except the CV: not on the site or social profiles. In Europe and other non-Muslim countries people read it as his first name. (Shoaib's decision.)
- **Anti-goal:** the CV says "Md. Shoaib Rana", as it does today. (Shoaib's decision.)
- **Anti-goal:** NotOnlyTV on the CV. Shoaib doesn't want an IPTV app on a CV. It stays on the site.
- **Anti-goal:** a count of years ("three years' experience"). It goes stale every year. Phrase experience without a number.
- **Anti-goal:** anything that reads as SEO stuffing to a recruiter.

## Constraints

- Google has known the site since 2026-11-13. On 2026-12-11 it had 7 pages indexed and 10 not: 7 "Discovered – not indexed", 1 soft 404, 1 redirect and 1 "Crawled – not indexed".
- CVs already sent out link to `linkedin.com/in/md-shoaib-rana-28928b215` and `/md-shoaib-rana-cv.pdf`. Both links must keep working.
  - Since the CV keeps "Md", the PDF keeps its path `/md-shoaib-rana-cv.pdf` and its download name `Md-Shoaib-Rana-CV.pdf`. No rename and no redirect.
- The IEEE paper credits him as "Rana, M. S.". The citation stays as published.
- Puppeteer is already a dev dependency, and the Netlify build already runs it (for article OG images), with Chrome cached under `node_modules/.cache/puppeteer`.
- Off-site steps are Shoaib's to do; the builder writes the checklist.

## Approaches

### Search

- **A. Same name and links everywhere (chosen).** Use one visible name and point every profile at the site. Submit the site to Bing as well as Google.
- **B. Mentions on other sites.** Only ORCID is taken now. Cross-posting articles comes later, if needed.
- **C. Site changes only.** Rejected: there's little left to gain from it alone.

### CV

- **A. Shared data file read by both the About page and a generated CV (chosen).** Career facts live in one module. The About page imports it, and a script renders an HTML CV from it and prints a PDF with Puppeteer. Moving the content out of `AboutMe.js` is a moderate refactor, but the two can't drift again.
- **B. A standalone HTML CV with its own copy of the content.** Rejected: every update would have to be made twice, which is how the current drift happened.
- **C. Shoaib re-exports from his original design tool.** Rejected: it leaves the outline-text problem in his hands, and the content would still be kept by hand.

## The design

### 1. Shared career data

- Create a data module, for example `src/data/career.js`.
- **Moves in from `AboutMe.js`, unchanged in shape:**
  - `experience`
  - `publication`
  - `affiliation`
  - `skillGroups`: names only; icons stay in `AboutMe.js`
  - `education`
  - `certifications`
- **New: `contact`**, used by the CV only:
  - email `ev1shoaib@gmail.com`
  - phone `+880 1601 269544`
  - location "Gulshan, Dhaka, Bangladesh"
  - web `ev1shoaib.com`
  - `github.com/Zureor`
  - LinkedIn
- **New: `summary`**, the profile text. The About page and the CV both use it.
- **New: `selectedProjects`**, used by the CV: Carton Connect and liminal, each with one line and the case-study URL. NotOnlyTV is excluded.
- **Fixes on the way in:**
  - Set `publication.status` to "Published".
  - Use the venue as on the site, and give the DOI as a link.
  - Keep the Packaging Coordinator dates as the site has them (06/2025 – 09/2026). The old CV's 08/2026 is wrong.
  - Write the employer "PAC-D, Allport Cargo Services USA" everywhere, not "PACD". The company's URL and the rest of the site use PAC-D, and "Shoaib Rana PAC-D" is a target search. *(Builder's call.)*

### 2. The new summary

Replace the "Computer Science graduate…" opener on the CV, the About page (`profile` and `description`) and the homepage meta description. The wording below is final: Shoaib reviewed it and asked only for the employer to come out. The meta descriptions use its first sentence, which keeps them under 160 characters. *(Builder's call.)*

> Systems developer who builds internal tools, live dashboards and reporting automation, taking each system from requirements to production on PostgreSQL and AWS. Background in business intelligence and data analytics, with published research in explainable machine learning.

The rules:

- No count of years.
- No single project in the opener; projects get their own section.
- No employer in the opener; Experience names it, and the summary has to survive a job change. (Shoaib's decision.)
- The degree stays in Education.

The About page's second paragraph (exploring generative AI) stays.

**Homepage greeting** (`src/layouts/Home/Profile.js`): the first sentence, "I'm Shoaib, a Computer Science graduate who designs and builds internal systems.", becomes "I'm Shoaib, a systems developer who builds the internal tools a business runs on." The rest of the paragraph stays. (Shoaib approved changing it; the exact wording awaits his OK.)

### 3. The generated CV

- **Script:** `scripts/generate-cv.js`. It renders an HTML template from the shared data and prints `public/md-shoaib-rana-cv.pdf` (A4, 2 pages) with Puppeteer.
- **Layout:** the same as today's CV:
  - The big name block.
  - The four-column contact strip.
  - Left-column section labels.
  - Dated rows.
  - The olive accent colour for organisations and links.
- **Length: two A4 pages, hard limit.** At this career stage recruiters expect one to two pages, and page three rarely gets read. (Shoaib left this to the builder's judgement.) To fit, the data gets a per-item `cv: false` flag. A flagged item stays on the About page and is left off the CV; wording is never forked. Hide in this order, only as far as needed:
  1. The minor skills: Canva, Cinema 4D, Unreal Engine, Photoshop & Lightroom.
  2. The GameX and IT Bangladesh internships.

  Don't shrink the type below the old CV's size to make it fit.
- **Sections, in order:**
  1. Profile
  2. Experience: the new Packaging Infrastructure System Developer role first
  3. Selected Projects
  4. Publication
  5. Professional Affiliations
  6. Skills: now including the Web & Cloud group
  7. Education
  8. Certifications
- **The name is "MD. SHOAIB RANA"**, as today.
- **Every URL is a real link:** web, GitHub, LinkedIn, email (`mailto:`), the DOI and project pages.
- **The text stays real text.** Don't flatten or outline it.
- **The PDF metadata title** is "Md. Shoaib Rana – CV".
- **Font:** the site's Gotham from `src/assets/fonts`. *(Builder's call: it keeps the CV in step with the site. The current CV uses a different grotesk that isn't in the repo.)*
- **When it runs:** `npm run cv` generates the PDF, and it also runs during `npm run build` so the deployed CV always matches the data. The PDF stays committed as well, so a local preview and the `/md-shoaib-rana-cv.pdf` link work without a build. *(Builder's call.)*

### 4. "Md" off the site

- Change `name` in `Meta.js` to "Shoaib Rana". It flows into every title, `og:site_name`, `author` and the Person node.
- Change the homepage H1 in `Intro.js`.
- Change the article byline in `Post.js`.
- Change the Contact page description.
- Update `LICENSE`, `public/humans.txt` and `PRODUCT.md`.
- **Exceptions:** the CV's path and download name (see Constraints), and the hidden `alternateName` below.

### 5. Homepage title

The homepage title becomes `Shoaib Rana – Systems Developer & Data Analyst`. Other pages keep `Page – Shoaib Rana`.

### 6. Person JSON-LD (`Meta.js`)

- Set `name` to "Shoaib Rana".
- Set `alternateName` to "Md. Shoaib Rana", "Md Shoaib Rana", "Shoaib", "evanahmedshoaib" and "Zureor". Visitors never see these; they connect the CV and the paper's credit to the site.
- Add `givenName` "Shoaib" and `familyName` "Rana".
- Add `image`: the profile photo, at an absolute URL.
- Add `https://orcid.org/0009-0003-4017-1920` to `sameAs`.

### 7. About page

- Render everything from the shared data. Visible content stays the same, apart from the new summary and "Published".
- Link the ORCID iD next to the publication.

### 8. Indexing

Find which 10 URLs Google hasn't indexed. Fix the soft 404, and check that the redirecting URL isn't listed in the sitemap or linked from the site.

### 9. Shoaib's off-site checklist (written by the builder)

1. **LinkedIn:**
   - Set the display name to "Shoaib Rana".
   - Add the site in Contact info as Portfolio, and the homepage to the Featured section.
   - Write a headline that matches the site's role.
   - Keep the `md-shoaib-rana-…` profile URL. LinkedIn doesn't redirect an old custom URL.
2. **GitHub (Zureor), X, Facebook, Instagram:** set the name to "Shoaib Rana" and add the site URL to each bio.
3. **ORCID (0009-0003-4017-1920):**
   - Set the published name to "Shoaib Rana", with "Md. Shoaib Rana" under "Also known as".
   - Import the IEEE paper through Crossref (DOI 10.1109/ICCSC71566.2026.11650312).
   - Add the site, LinkedIn and GitHub under Websites.
4. **Search consoles:**
   - Google Search Console: request indexing for the homepage, About page and case studies once the changes are live.
   - Bing Webmaster Tools: import from Search Console and submit the sitemap.
5. **Send the new CV** wherever the old one went (job boards, recent applications).
6. **Check in four to six weeks:** search for "Shoaib Rana", "Shoaib Rana developer" and "Shoaib Rana PAC-D" logged out, on Google and Bing. Ask ChatGPT and Gemini who Shoaib Rana, the developer at PAC-D, is.

## Left to the builder

- The data module's exact name and shape, as long as the About page and the CV both read from it.
- How the homepage gets the name-first title.
- The HTML/CSS of the CV template, within the layout described.
- How the build step is wired, as long as a failed CV render fails the build loudly.
- How to find the unindexed URLs. The coverage export has no URL list, so ask Shoaib for the one from the GSC Pages report.
- Where the checklist lives. Suggested: `docs/superpowers/specs/2026-12-17-name-search-checklist.md`.
