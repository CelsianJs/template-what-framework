// Runs on the output of `vite build`: the same files Vura serves.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';

const dist = new URL('../dist/', import.meta.url);
const html = readFileSync(new URL('index.html', dist), 'utf8');

test('the page has a title and a description', () => {
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]+"/);
});

test('every file the page asks for was built', () => {
  const files = [...html.matchAll(/(?:src|href)="\/([^"]+)"/g)].map((match) => match[1]);
  assert.ok(files.some((file) => file.endsWith('.js')), 'the page loads a script');
  for (const file of files) assert.ok(existsSync(new URL(file, dist)), `${file} is missing`);
});

test('the JavaScript stays small', () => {
  const scripts = readdirSync(new URL('assets/', dist)).filter((file) => file.endsWith('.js'));
  const size = scripts.reduce((sum, file) => sum + gzipSync(readFileSync(new URL(`assets/${file}`, dist))).length, 0);
  // It starts at about 10 KB. Raise the limit when your app needs more.
  assert.ok(size < 100_000, `the JavaScript is ${size} bytes with gzip`);
});
