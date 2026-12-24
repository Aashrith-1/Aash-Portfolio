import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeMarqueeOffset,
  computeCardTargetScale,
  computeCharOpacity,
  validateContactForm,
  buildMailtoHref,
  filterProjects,
  computeScrollProgress,
  pickActiveSection,
} from './portfolio';
import { PROJECTS } from '../data/portfolio';

test('clamp restricts numbers to bounds', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(25, 0, 10), 10);
});

test('computeMarqueeOffset scales scroll distance accurately', () => {
  assert.equal(computeMarqueeOffset(500, 900, 800, 0.3), 120);
  assert.equal(computeMarqueeOffset(0, 0, 900, 0.3), 270);
});

test('computeCardTargetScale recedes earlier sticky cards progressively', () => {
  assert.equal(computeCardTargetScale(0, 3), 0.94);
  assert.equal(computeCardTargetScale(1, 3), 0.97);
  assert.equal(computeCardTargetScale(2, 3), 1);
  assert.equal(computeCardTargetScale(0, 0), 1);
});

test('computeCharOpacity reveals characters from 0.2 to 1 along scroll progress', () => {
  assert.equal(computeCharOpacity(0, 0, 10), 0.2);
  assert.equal(computeCharOpacity(0.5, 0, 10), 1);
  assert.equal(computeCharOpacity(0.05, 0, 10), 0.6);
  assert.equal(computeCharOpacity(1, 9, 10), 1);
});

test('validateContactForm rejects invalid inputs and accepts complete entries', () => {
  const invalid = validateContactForm({ name: 'A', email: 'not-an-email', message: 'Hi' });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    message: 'Would love to collaborate on an AI computer vision project.',
  });
  assert.deepEqual(valid, {});
});

test('buildMailtoHref encodes subject and message body cleanly', () => {
  const href = buildMailtoHref('aashrithpandala@gmail.com', {
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    message: 'Hello Aashrith!',
  });
  assert.ok(href.startsWith('mailto:aashrithpandala@gmail.com?subject='));
  assert.ok(href.includes('Jordan%20Lee'));
  assert.ok(href.includes('Hello%20Aashrith!'));
});

test('filterProjects narrows down projects by domain accurately', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 3);
  assert.equal(filterProjects(PROJECTS, 'data-ml').length, 1);
  assert.equal(filterProjects(PROJECTS, 'data-ml')[0].id, 'space-debris');
  assert.equal(filterProjects(PROJECTS, 'ai-cv')[0].id, 'cognitive-agent');
  assert.equal(filterProjects(PROJECTS, 'fullstack-ai')[0].id, 'thyro-ai');
});

test('computeScrollProgress clamps ratio between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 3000, 1000), 0);
  assert.equal(computeScrollProgress(1000, 3000, 1000), 0.5);
  assert.equal(computeScrollProgress(2500, 3000, 1000), 1);
  assert.equal(computeScrollProgress(100, 500, 900), 1);
});

test('pickActiveSection selects the deepest section crossing the anchor line', () => {
  const sections = [
    { id: 'about', top: 900, bottom: 1800 },
    { id: 'services', top: 1800, bottom: 3200 },
    { id: 'projects', top: 3200, bottom: 5000 },
    { id: 'contact', top: 5000, bottom: 5800 },
  ];
  assert.equal(pickActiveSection(sections, 300), null);
  assert.equal(pickActiveSection(sections, 950), 'about');
  assert.equal(pickActiveSection(sections, 2100), 'services');
  assert.equal(pickActiveSection(sections, 5200), 'contact');
});
