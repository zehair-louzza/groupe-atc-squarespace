import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TRADE_ICONS, toolIcon } from '../src/templates.mjs';
const services = JSON.parse(readFileSync(new URL('../data/services.json', import.meta.url), 'utf8'));
const page = name => readFileSync(new URL(`../site/${name}.html`, import.meta.url), 'utf8');

test('chaque métier a sa propre icône, sur l’accueil et la page Métiers', () => {
  const ids = (services.families ?? services).map(f => f.id);
  assert.deepEqual(Object.keys(TRADE_ICONS).sort(), [...ids].sort());
  assert.equal(new Set(Object.values(TRADE_ICONS)).size, 6);
  for (const name of Object.values(TRADE_ICONS)) for (const p of ['index', 'metiers']) assert.match(page(p), new RegExp(`tool-${name}"`));
});

test('les icônes chantier sont décoratives et sans contenu actif', () => {
  const svg = toolIcon('hard-hat', 40);
  assert.match(svg, /aria-hidden="true"/);
  assert.match(svg, /class="tone"/);
  assert.doesNotMatch(svg, /<script|href=|opacity="0\.2"/);
});
