import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const output = new URL('../dist/', import.meta.url);
const page = await readFile(new URL('index.html', output), 'utf8');

test('catalog publishes three products and has a working section link', () => {
  assert.match(page, /<a href="#catalog">/);
  assert.match(page, /<section id="catalog"/);
  assert.equal((page.match(/<article>/g) ?? []).length, 3);
  for (const product of ['Масляный фильтр', 'Тормозные колодки', 'Свечи зажигания']) {
    assert.ok(page.includes(`<h2>${product}</h2>`), product);
  }
});

test('stylesheet resolves from a GitHub Pages project subpath', async () => {
  const match = page.match(/<link rel="stylesheet" href="(\.\/[^"]+)">/);
  assert.ok(match, 'Expected a relative stylesheet link');
  const css = await readFile(new URL(match[1], output), 'utf8');
  assert.match(css, /#catalog\s*\{/);
});
