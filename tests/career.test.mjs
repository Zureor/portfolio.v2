import assert from 'node:assert/strict';
import test from 'node:test';
import {
  certifications,
  cvHiddenSkills,
  education,
  experience,
  publication,
  selectedProjects,
  skillGroups,
  summary,
} from '../src/data/career.js';

test('summary is the approved text', () =>
  assert.equal(
    summary,
    'Systems developer who builds internal tools, live dashboards and reporting automation, taking each system from requirements to production on PostgreSQL and AWS. Background in business intelligence and data analytics, with published research in explainable machine learning.'
  ));

test('summary has no years, employer or project', () =>
  assert.doesNotMatch(summary, /\d|PAC-?D|Carton|Primark/));

test('no PACD spelling', () => assert.doesNotMatch(JSON.stringify(experience), /PACD/));

test('current role first', () =>
  assert.equal(experience[0].role, 'Packaging Infrastructure System Developer'));

test('coordinator dates', () => assert.equal(experience[1].period, '06/2025 - 09/2026'));

test('paper published with ORCID', () => {
  assert.equal(publication.status, 'Published');
  assert.equal(publication.orcid, 'https://orcid.org/0009-0003-4017-1920');
});

test('no NotOnlyTV in CV projects', () =>
  assert.ok(!selectedProjects.some(p => /notonlytv/i.test(p.id + p.title + p.url))));

test('selected projects are Carton Connect and liminal', () =>
  assert.deepEqual(
    selectedProjects.map(p => p.id),
    ['carton-connect', 'liminal']
  ));

test('every hidden skill exists', () => {
  const all = skillGroups.flatMap(g => g.items);
  cvHiddenSkills.forEach(s => assert.ok(all.includes(s), s));
});

test('every section non-empty', () =>
  [experience, skillGroups, education, certifications].forEach(a =>
    assert.ok(a.length > 0)
  ));
