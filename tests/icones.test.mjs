import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { houseIcon } from '../src/templates.mjs';
import { TRADE_DRAWINGS } from '../src/icones/metiers.mjs';
import { GESTES, ETATS, iconesCss } from '../src/icones/gestes.mjs';
const services = JSON.parse(readFileSync(new URL('../data/services.json', import.meta.url), 'utf8'));
const page = name => readFileSync(new URL(`../site/${name}.html`, import.meta.url), 'utf8');

test('chaque métier a sa propre icône, sur l’accueil et la page Métiers', () => {
  const ids = (services.families ?? services).map(f => f.id);
  assert.deepEqual(Object.keys(TRADE_DRAWINGS).sort(), [...ids].sort());
  assert.equal(new Set(Object.values(TRADE_DRAWINGS).map(d => JSON.stringify(d.tool))).size, 6);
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
  assert.match(houseIcon('plomberie', 200), /radialGradient/);
  assert.match(houseIcon('briefcase', 68), /radialGradient/);
  assert.doesNotMatch(houseIcon('plomberie', 44), /radialGradient id="hi\d+d/);
});

test('chaque métier joue son propre geste, chaque piste vise une pièce du dessin', () => {
  for (const name of Object.keys(TRADE_DRAWINGS)) {
    const svg = houseIcon(name, 64), g = GESTES[name];
    assert.ok(g.dureeEntree <= 800 && g.duree <= 1600, name);
    for (const [piece] of [...g.geste, ...g.entree]) assert.match(svg, new RegExp(`class="p-${piece}"`), `${name} ${piece}`);
  }
  for (const [piece] of GESTES.objet.geste) assert.match(houseIcon('hard-hat', 64), new RegExp(`class="p-${piece}"`));
});

test('les animations respectent « moins d’animations », s’arrêtent seules et n’animent que transform et opacity', () => {
  const css = iconesCss();
  assert.equal(css, readFileSync(new URL('../site/icones.css', import.meta.url), 'utf8'));
  assert.doesNotMatch(css.slice(0, css.indexOf('@media')), /animation:/);
  assert.match(css, /prefers-reduced-motion:no-preference/);
  assert.doesNotMatch(css, /infinite/);
  for (const e of Object.values(ETATS)) assert.ok(e.duree * (e.cycles ?? 1) < 5000);
  const images = css.slice(css.indexOf('@keyframes'));
  assert.deepEqual([...new Set([...images.matchAll(/[{;]([a-z-]+):/g)].map(m => m[1]))].sort(), ['animation-timing-function', 'opacity', 'transform']);
  assert.match(page('plomberie'), /icones\.css\?v=1.*icones\.js\?v=3/);
});

test('le formulaire montre l’envoi, la réussite et l’échec, toujours avec un texte', () => {
  const html = page('contact');
  for (const state of ['loading', 'success', 'error']) assert.match(html, new RegExp(`data-state="${state}"`));
  assert.match(html, /id="request-sent"[^>]*><svg[\s\S]*?<\/svg><p class="eyebrow">Demande envoyée/);
});

test('chaque page aux icônes animées peut les mettre en pause', () => {
  for (const file of readdirSync(new URL('../site/', import.meta.url)).filter(f => f.endsWith('.html'))) {
    const html = page(file.slice(0, -5));
    if (/data-duree/.test(html)) assert.match(html, /class="(motion-pause|atc-pause)"/, file);
  }
});
