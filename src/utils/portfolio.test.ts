import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, PROFILE, SKILLS } from '../data/portfolio';
import { filterProjects, getFilterCount } from './portfolioFilters';
import { validateContactForm } from './contactValidation';
import { buildResumePdfBytes, escapePdfText, wrapText } from './resumePdf';

test('portfolio data contains all required student details, skills, and projects', () => {
  assert.equal(PROFILE.name, 'Sagar');
  assert.equal(PROFILE.srn, 'R25EA196');
  assert.equal(PROFILE.university, 'REVA University');

  const skillNames = SKILLS.map((s) => s.name);
  assert.deepEqual(skillNames, ['C', 'C++', 'Java', 'Python', 'HTML', 'CSS']);

  assert.equal(PROJECTS.length, 3);
  assert.ok(PROJECTS.some((p) => p.title.includes('AttendEase')));
  assert.ok(PROJECTS.some((p) => p.title.includes('Dandiya Festival')));
  assert.ok(PROJECTS.some((p) => p.title.includes('MyFirstGitProject')));
});

test('filterProjects filters accurately by language and returns all for All', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 3);
  assert.equal(getFilterCount(PROJECTS, 'Python'), 1);
  assert.equal(filterProjects(PROJECTS, 'Python')[0].id, 'attendease');
  assert.equal(filterProjects(PROJECTS, 'Java')[0].id, 'dandiya-festival-booking');
  assert.equal(getFilterCount(PROJECTS, 'Web & Git'), 1);
  assert.equal(filterProjects(PROJECTS, 'Web & Git')[0].id, 'my-first-git-project');
});

test('validateContactForm rejects empty or invalid submissions with field errors', () => {
  const emptyResult = validateContactForm({
    name: ' ',
    email: '',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateContactForm({
    name: 'Ananya',
    email: 'not-an-email',
    subject: 'Internship chat',
    message: 'Would love to connect about a summer project.',
  });
  assert.equal(badEmail.isValid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);
});

test('validateContactForm accepts and trims valid submissions', () => {
  const result = validateContactForm({
    name: '  Rohan Sharma  ',
    email: ' rohan@example.com ',
    subject: '  Project collaboration  ',
    message: '  Loved looking through AttendEase and would like to collaborate!  ',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Rohan Sharma');
  assert.equal(result.sanitized.email, 'rohan@example.com');
});

test('resume PDF generator escapes special characters and produces a valid PDF 1.4 byte stream', () => {
  assert.equal(escapePdfText('B.Tech (AI & ML) – REVA'), 'B.Tech \\(AI & ML\\) - REVA');
  assert.deepEqual(wrapText('one two three four', 9), ['one two', 'three', 'four']);

  const bytes = buildResumePdfBytes();
  const decoded = new TextDecoder().decode(bytes);
  assert.ok(decoded.startsWith('%PDF-1.4\n'));
  assert.ok(decoded.includes('xref\n0 7\n'));
  assert.ok(decoded.trimEnd().endsWith('%%EOF'));
  assert.ok(decoded.includes('R25EA196'));
  assert.ok(decoded.includes('REVA University'));
  assert.ok(decoded.includes('AttendEase'));
});
