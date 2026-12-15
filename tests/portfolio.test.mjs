import assert from 'node:assert/strict';
import test from 'node:test';
import { profile, projects } from '../src/app/portfolio-data.mjs';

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
