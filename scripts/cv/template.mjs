// Renders the CV as HTML from the shared career data (src/data/career.js).
// scripts/generate-cv.mjs prints it to public/md-shoaib-rana-cv.pdf.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const css = readFileSync(fileURLToPath(new URL('./cv.css', import.meta.url)), 'utf-8');

const esc = value =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;

// "06/2025 - 09/2026" → "06/2025 – 09/2026"
const period = value => esc(value).replace(' - ', ' – ');

// The CV keeps "Md." (the site does not).
const NAME = 'Md. Shoaib Rana';

const section = (label, body, className = '') =>
  `<section class="section ${className}"><h2 class="label">${esc(label)}</h2><div class="body">${body}</div></section>`;

// date === null: no date column (the section label already fills it).
const row = (date, content) =>
  date === null
    ? `<div class="row single"><div class="content">${content}</div></div>`
    : `<div class="row"><div class="date">${date}</div><div class="content">${content}</div></div>`;

const bullets = points =>
  points.length === 1
    ? `<p>${esc(points[0])}</p>`
    : `<ul>${points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`;

function contactStrip(contact) {
  const cell = (label, html) =>
    `<div class="contact-cell"><span class="contact-label">${label}</span>${html}</div>`;
  return `<div class="contact">
    ${cell('Email', link(`mailto:${contact.email}`, contact.email))}
    ${cell('Phone', link(`tel:${contact.phone.replace(/\s/g, '')}`, contact.phone))}
    ${cell('Location', esc(contact.location))}
    ${cell(
      'Web',
      [
        link(`https://${contact.web}/`, contact.web),
        link(`https://${contact.github}`, contact.github),
        link(`https://www.${contact.linkedin}/`, 'LinkedIn'),
      ].join('<br>')
    )}
  </div>`;
}

function experienceRows(experience) {
  return experience
    .filter(item => item.cv !== false)
    .map(item =>
      row(
        period(item.period),
        `<h3>${esc(item.role)}</h3>
         <p class="org">${esc(item.org)} · ${esc(item.location)}</p>
         ${bullets(item.points)}`
      )
    )
    .join('');
}

function projectRows(projects) {
  return projects
    .map(project =>
      row(
        null,
        `<h3>${link(project.url, project.title)} <a class="project-link" href="${esc(project.url)}">${esc(project.url.replace('https://', ''))}</a></h3>
         <p>${esc(project.line)}</p>`
      )
    )
    .join('');
}

function publicationRow(publication) {
  // Bold his own credit in the author list, as citations on CVs usually do.
  const authors = esc(publication.authors).replace(
    'Rana, M. S.',
    '<strong>Rana, M. S.</strong>'
  );
  const doi = `https://doi.org/${publication.doi}`;
  return row(
    esc(publication.year),
    `<p>${authors} (${esc(publication.year)}). “<strong>${esc(publication.paperTitle)}</strong>.” <em>${esc(publication.venue)}</em></p>
     <p class="org">${esc(publication.status)} · DOI ${link(doi, publication.doi)}</p>
     <p class="muted">${esc(publication.contribution)}</p>`
  );
}

function skillsTable(skillGroups, hidden) {
  const rows = skillGroups
    .map(group => {
      const items = group.items.filter(item => !hidden.includes(item));
      return items.length
        ? `<tr><th>${esc(group.name)}</th><td>${esc(items.join(', '))}</td></tr>`
        : '';
    })
    .join('');
  return `<table class="skills">${rows}</table>`;
}

// Education and Certifications sit side by side, so the date moves under each entry.
function educationRows(education) {
  return education
    .map(item =>
      row(
        null,
        `<h3>${esc(item.qualification)}</h3><p>${esc(item.institution)}</p>
         <p class="meta">${period(item.period)} · ${esc(item.gradeLabel)} ${esc(item.grade)}</p>`
      )
    )
    .join('');
}

function certificationRows(certifications) {
  return certifications
    .map(item =>
      row(
        null,
        `<h3>${esc(item.name)}</h3><p>${esc(item.issuer)}${item.programme ? ` · ${esc(item.programme)}` : ''}</p>
         <p class="meta">${esc(item.year)}</p>`
      )
    )
    .join('');
}

/**
 * @param {typeof import('../../src/data/career.js')} data
 * @param {{ fontDir: string }} opts  file:// URL of src/assets/fonts, ending without a slash
 */
export function renderCvHtml(data, { fontDir }) {
  const fonts = [
    ['book', 400],
    ['medium', 500],
    ['bold', 700],
  ]
    .map(
      ([file, weight]) =>
        `@font-face{font-family:Gotham;font-weight:${weight};font-style:normal;src:url("${fontDir}/gotham-${file}.woff2") format("woff2");}`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(NAME)} – CV</title>
<style>${fonts}\n${css}</style>
</head>
<body>
<header class="masthead">
  <h1>${esc(NAME)}</h1>
  ${contactStrip(data.contact)}
</header>
${section('Profile', `<p class="summary">${esc(data.summary)}</p>`, 'inline')}
${section('Experience', experienceRows(data.experience))}
${section('Selected Projects', projectRows(data.selectedProjects), 'inline')}
${section('Publication', publicationRow(data.publication))}
${section(
  'Professional Affiliations',
  row(
    period(data.affiliation.period),
    `<h3>${esc(data.affiliation.role)}</h3><p class="org">${esc(data.affiliation.org)}</p>`
  )
)}
${section('Skills', skillsTable(data.skillGroups, data.cvHiddenSkills), 'inline')}
<div class="pair">
${section('Education', educationRows(data.education))}
${section('Certifications', certificationRows(data.certifications))}
</div>
</body>
</html>`;
}

/** Pages in a PDF, counted from its page objects (`/Type /Page`, not `/Pages`). */
export function countPdfPages(bytes) {
  return (bytes.match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length;
}
