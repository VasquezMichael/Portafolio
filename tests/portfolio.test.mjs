import assert from 'node:assert/strict';
import test from 'node:test';
import { education, experience, profile, projects, technologyGroups } from '../src/app/portfolio-data.mjs';

test('each project has a unique anchor and tells a complete case study', () => {
  assert.equal(projects.length, 3);
  assert.equal(new Set(projects.map(({ id }) => id)).size, projects.length);
  for (const project of projects) {
    assert.match(project.id, /^[a-z0-9-]+$/);
    for (const field of ['title', 'description', 'contribution', 'decision']) {
      assert.ok(project[field].length > 12);
    }
    assert.ok(project.stack.length > 1);
  }
});

test('portfolio destinations are HTTPS and only published code samples are linked', () => {
  for (const destination of [profile.github, profile.linkedin, ...projects.flatMap(({ source }) => source ? [source] : [])]) {
    const url = new URL(destination);
    assert.equal(url.protocol, 'https:');
    assert.ok(['github.com', 'www.linkedin.com'].includes(url.hostname));
  }
  assert.deepEqual(projects.flatMap(({ source }) => source ? [source] : []), [
    'https://github.com/VasquezMichael/automatizacion_arcore',
    'https://github.com/VasquezMichael/puro-origen-eerr',
  ]);
});


test('Mobirent credits the team and describes the documented contribution', () => {
  const mobirent = projects.find(({ id }) => id === 'mobirent');
  assert.ok(mobirent);
  assert.match(mobirent.description, /en equipo junto a Tomás Ferrer/);
  assert.match(mobirent.contribution, /dos factores/);
  assert.match(mobirent.decision, /reservas futuras/);
  assert.ok(mobirent.stack.includes('MongoDB'));
});


test('profile shows the complete location and separates education from professional experience', () => {
  assert.equal(profile.location, 'La Plata, Buenos Aires, Argentina');
  assert.deepEqual(experience.map(({ organization }) => organization), ['Puro de Origen', 'JA Miners']);
  assert.deepEqual(education.map(({ organization }) => organization), ['Universidad Nacional de La Plata', 'Coderhouse']);
  assert.deepEqual(education[1].programs, ['Curso de JavaScript', 'Curso de React.js']);
  assert.match(experience[0].highlights.join(' '), /OCR.*Intermedia IT.*Product Owner.*proveedor del ERP/);
});

test('technology summary groups the tools used across the three cases', () => {
  const tools = technologyGroups.flatMap((group) => group.tools);
  for (const tool of ['React', 'Next.js', 'Node.js', 'NestJS', 'Express', 'MongoDB', 'Playwright']) assert.ok(tools.includes(tool));
  assert.equal(new Set(tools).size, tools.length);
});
