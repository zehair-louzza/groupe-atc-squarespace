import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { houseIcon } from '../src/templates.mjs';
import { TRADE_DRAWINGS } from '../src/icones/metiers.mjs';
const services = JSON.parse(readFileSync(new URL('../data/services.json', import.meta.url), 'utf8'));
const page = name => readFileSync(new URL(`../site/${name}.html`, import.meta.url), 'utf8');

test('chaque métier a sa propre icône, sur l’accueil et la page Métiers', () => {
  const ids = (services.families ?? services).map(f => f.id);
  assert.deepEqual(Object.keys(TRADE_DRAWINGS).sort(), [...ids].sort());
  assert.equal(new Set(Object.values(TRADE_DRAWINGS).map(d => d.tool)).size, 6);
  for (const name of Object.keys(TRADE_DRAWINGS)) for (const p of ['index', 'metiers']) assert.match(page(p), new RegExp(`house-${name}"`));
});

test('les icônes reprennent la maison du logo, décoratives et sans contenu actif', () => {
  const svg = houseIcon('hard-hat', 64);
  assert.match(svg, /aria-hidden="true"/);
  assert.match(svg, /#FDD23C.*#FF5757.*#00BF63/);
  assert.doesNotMatch(svg, /<script|href="(?!#)|<mask/);
});

test('les dégradés des icônes ont un identifiant unique sur chaque page', () => {
  for (const p of ['index', 'metiers', 'partenariat', 'plomberie']) {
    const html = page(p), ids = [...html.matchAll(/ id="(hi\d+\w)"/g)].map(m => m[1]);
    assert.ok(ids.length);
    assert.equal(new Set(ids).size, ids.length);
    for (const [, ref] of html.matchAll(/(?:url\(|href=")#(hi\d+\w)/g)) assert.ok(ids.includes(ref), ref);
  }
});

test('le relief est réservé aux grandes icônes', () => {
  assert.match(houseIcon('plomberie', 200), /<use href="#hi\d+s"/);
  assert.match(houseIcon('briefcase', 68), /<use href="#hi\d+s"/);
  assert.doesNotMatch(houseIcon('plomberie', 44), /<use|radialGradient/);
});
