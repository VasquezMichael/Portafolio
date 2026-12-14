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
  assert.equal(projects.filter(({ source }) => source).length, 1);
});
