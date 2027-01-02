/* Icône de marque : la maison aux trois traits du logo, l'outil à l'intérieur, découpé en pièces (p-…) que src/icones/gestes.mjs anime.
 * L'outil suit --tool ; --glint et --glint-2 règlent la force du reflet (plus léger sur fond sombre, pour garder un blanc franc).
 * À partir de RELIEF_FROM pixels, léger relief : formes galbées et traits bombés. En dessous, il ne se lit pas : dessin plat. */
import { TRADE_DRAWINGS } from './metiers.mjs';
import { GESTES } from './gestes.mjs';
const RELIEF_FROM = 64;
// Par couleur du logo : base, lumière, bas, ombre
const COLORS = { j: ['#FDD23C', '#FFE57A', '#F2B90F', '#CF9500'], r: ['#FF5757', '#FF9C94', '#E23A40', '#BF2F38'], v: ['#00BF63', '#7FE6AF', '#009A50', '#00813F'] };
const WALLS = { j: 'M20.5 32 9.5 41.3V87H37', r: 'M31.5 22.7 48 8.7 86.5 41.3V70', v: 'M48 87H76.5L86.5 80' };
const AXIS = 'gradientUnits="userSpaceOnUse" x1="19.35" y1="22.92" x2="78.69" y2="93.208"';
const START = 30, END = 122;
const round = n => +n.toFixed(3);
const at = t => round((t - START) / (END - START));
const stop = (offset, color, opacity) => `<stop offset="${offset}" stop-color="${color}"${opacity === undefined ? '' : ` stop-opacity="${opacity}"`}/>`;
const shine = ([base, light, deep], t) => stop(at(t - 18), base) + stop(at(t), light) + stop(at(t + 1.1), base) + stop(1, deep);
const shapes = markup => markup.replace(/<\/?g[^>]*>/g, '').match(/<(?:path|rect)[^>]*\/>/g);
const filled = (markup, fill) => markup.replace(/<(path|rect) /g, `<$1 fill="${fill}" `);
const part = (name, content, extra = '') => `<g class="p-${name}"${extra}>${content}</g>`;
const hidden = (name, content) => part(name, content, ' opacity="0"');
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const clip = (id, content) => `<clipPath id="${id}">${content}</clipPath>`;

/* Pièces de chaque métier, de l'arrière vers l'avant. P : formes de l'outil ; tool() : en noir ou blanc ; color() : couleur du métier. */
const PARTS = {
  electricite: ({ P, accent, tool, color, id }) => ({
    defs: `<radialGradient id="${id}h">${stop(0, '#FFC81E', .75)}${stop(1, '#FFC81E', 0)}</radialGradient>`,
    body: hidden('halo', `<circle cx="48" cy="44" r="29" fill="url(#${id}h)"/>`) + part('ampoule', tool(P[0]) + hidden('lueur', filled(P[0], '#FFC81E'))) + part('culot', tool(P.slice(1).join(''))) + part('eclair', color(accent)),
    over: hidden('etincelle', '<circle r="5" fill="#FFC81E" fill-opacity=".35"/><circle r="2.4" fill="#fff" stroke="#F2A900" stroke-width="1.2"/>') }),
  plomberie: ({ P, accent, tool, color }) => ({
    body: part('robinet', tool(P[0] + P[1] + P[3])) + part('croisillon', tool(P[2])) + hidden('onde', '<ellipse cx="66" cy="86" rx="9" ry="1.3" fill="#00BF63"/>') + part('goutte', color(accent)) + hidden('ecla1', dot(66, 85, 1.7, '#00BF63')) + hidden('ecla2', dot(66, 85, 1.4, '#00BF63')) }),
  serrurerie: ({ P, accent, tool, color }) => {
    const key = (stroke, width) => `<g fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"><path d="M48 62 57 71"/><circle cx="61.5" cy="75.5" r="5"/></g>`;
    return { body: part('anse', tool(P[0])) + part('corps', tool(P[1])) + part('serrure', color(accent)) + hidden('cle', key('#fff', 6.5) + key('#FDD23C', 3.6)) };
  },
  renovation: ({ P, tool, color, id }) => ({
    defs: clip(`${id}q`, '<path d="M29.7 30.5H58.7V45.5H29.7Z"/>'),
    body: part('peinture', color('<path d="M30.5 47.3H58V66.5A1.5 1.5 0 0 1 56.5 68H32A1.5 1.5 0 0 1 30.5 66.5Z"/>')) + part('coulure', color('<path d="M36.5 66H41.1V76.2A2.3 2.3 0 0 1 36.5 76.2Z"/>'))
      + part('rouleau', part('manchon', tool(P.slice(0, 3).join('')) + `<g clip-path="url(#${id}q)">${hidden('grain', `<path stroke="#fff" stroke-opacity=".3" stroke-width="1.1" d="${[18, 23, 28, 33, 38, 43, 48, 53].map(y => `M28 ${y}H60`).join('')}"/>`)}</g>`) + part('manche', tool(P.slice(3).join('')))) }),
  maconnerie: ({ P, source, accent, tool, color }) => ({
    body: hidden('mortier', '<path fill="#B9B4A8" d="M37.5 69H58.5V71H37.5Z"/>') + part('mur', tool(P.slice(5).join(''))) + part('brg', tool(P[3])) + part('brd', tool(P[4])) + part('truelle', tool(source[0])) + part('brique', color(accent)) + hidden('pous1', dot(40, 69, 1.3, '#9A958A')) + hidden('pous2', dot(56, 69, 1.3, '#9A958A')) }),
  menuiserie: ({ P, tool, color }) => ({
    body: part('plg', color('<path d="M42.5 70V79H23A1.5 1.5 0 0 1 21.5 77.5V71.5A1.5 1.5 0 0 1 23 70Z"/>')) + part('pld', color('<path d="M44.5 70H73A1.5 1.5 0 0 1 74.5 71.5V77.5A1.5 1.5 0 0 1 73 79H44.5Z"/>')) + part('pont', color('<path d="M42 75.5H45V79H42Z"/>')) + hidden('plein', '<path fill="#FAC934" d="M42 70H45V79H42Z"/>')
      + hidden('sci1', dot(43, 78, 1.2, '#C79A2B')) + hidden('sci2', dot(44, 78, .9, '#C79A2B')) + hidden('sci3', dot(42.5, 78, 1, '#C79A2B')) + part('scie', tool(P.join(''))) }),
};
const BAND = '<path fill="#fff" fill-opacity=".5" d="M-8 96 46 10H56L2 96Z"/>';
let count = 0;

function draw(size, { id, edge, classes, data = '', defs = '', content, tint }) {
  const gradient = (key, stops) => `<linearGradient id="${id}${key}" ${AXIS}>${stops}</linearGradient>`;
  const green = ([base, light, deep]) => stop(at(96), base) + stop(at(108), light) + stop(at(109.1), base) + stop(1, deep);
  const relief = size >= RELIEF_FROM;
  const wall = k => part(`m${k}`, relief
    ? `<path stroke="${COLORS[k][3]}" d="${WALLS[k]}"/><path stroke="url(#${id}${k})" stroke-width="2.7" transform="translate(-.2 -.35)" d="${WALLS[k]}"/>`
    : `<path stroke="url(#${id}${k})" d="${WALLS[k]}"/>`);
  return `<svg class="house-icon ${classes}" width="${size}" height="${size}" viewBox="0 0 96 96" aria-hidden="true" focusable="false"${data}><defs>${gradient('j', shine(COLORS.j, edge)) + gradient('r', shine(COLORS.r, edge)) + gradient('v', green(COLORS.v)) + (tint ? gradient('a', tint) : '') + defs}</defs>${part('tout', part('maison', `<g fill="none" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${['j', 'r', 'v'].map(wall).join('')}</g>`) + content)}</svg>`;
}
const dome = (id, shade, strength) => `<radialGradient id="${id}" cx=".3" cy=".2" r=".95">${stop(0, '#fff', .32)}${stop(.45, '#fff', 0)}${stop(.5, shade, 0)}${stop(1, shade, strength)}</radialGradient>`;

export const houseIcon = (name, size, glyph) => {
  const art = TRADE_DRAWINGS[name], id = `hi${++count}`, relief = size >= RELIEF_FROM, edge = art?.glint ?? 66;
  const ink = (t, v) => `<stop offset="${at(t)}" style="stop-color:var(--tool,#232323)${v ? `;stop-opacity:var(${v})` : ''}"/>`;
  // Les glyphes Phosphor sont réduits : le reflet reçoit la transformation inverse pour garder le même angle
  const place = art ? 'translate(48 56) scale(.95) translate(-48 -55.5)' : 'translate(23 30) scale(.195)';
  const inverse = art ? '' : ' gradientTransform="scale(5.128) translate(-23 -30)"';
  const tool = s => `<g fill="url(#${id}t)">${s}</g>${relief ? `<g fill="url(#${id}d)">${s}</g>` : ''}`;
  const color = s => filled(s, `url(#${id}a)`) + (relief ? filled(s, `url(#${id}e)`) : '');
  const source = art ? art.tool.map(t => t.art) : [glyph];
  const drawn = art ? PARTS[name]({ P: shapes(source.join('')), source, accent: art.accent, tool, color, id }) : { body: tool(glyph) };
  // Découpe du reflet : les formes de l'outil, sans groupes (interdits dans clipPath)
  const outline = source.join('').replace(/<g transform="([^"]*)">(.*?)<\/g>/g, (_, move, inner) => inner.replace(/<(path|rect) /g, `<$1 transform="${move}" `)).replace(/<\/?g[^>]*>/g, '') + (art?.accent ?? '');
  const band = `<g clip-path="url(#${id}c)">${art ? hidden('reflet', BAND) : `<g transform="scale(5.128) translate(-23 -30)">${hidden('reflet', BAND)}</g>`}</g>`;
  const gesture = GESTES[art ? name : 'objet'];
  return draw(size, { id, edge, classes: `house-${name}${art ? '' : ' house-objet'}`, data: ` data-duree="${gesture.duree}"${gesture.dureeEntree ? ` data-entree="${gesture.dureeEntree}"` : ''}`,
    tint: art && shine(COLORS[art.color], art.accentGlint ?? edge),
    defs: `<linearGradient id="${id}t" ${AXIS}${inverse}>${ink(edge - 20) + ink(edge, '--glint') + ink(edge + 1.1) + ink(edge + 2.4) + ink(edge + 3, '--glint-2') + ink(edge + 4, '--glint-2') + ink(edge + 4.6)}</linearGradient>`
      + (relief ? dome(`${id}d`, '#000', .26) + (art ? dome(`${id}e`, COLORS[art.color][3], .75) : '') : '') + clip(`${id}c`, outline) + (drawn.defs ?? ''),
    content: part('outil', `<g transform="${place}">${drawn.body}${band}</g>`) + (drawn.over ?? '') });
};

/* État du formulaire : la maison seule, avec sa coche ou son point d'exclamation. Toujours accompagner d'un texte. */
export const stateIcon = (state, size) => draw(size, { id: `hi${++count}`, edge: 66, classes: 'house-etat', data: ` data-state="${state}"`,
  content: { loading: '', success: hidden('ok', '<g fill="none" stroke="#007A40" stroke-width="7" stroke-linecap="round"><g class="p-ok1"><path d="M33 57 43.5 67.5"/></g><g class="p-ok2"><path d="M43.5 67.5 64 44"/></g></g>'),
    error: hidden('ko', '<g fill="none" stroke="#B3261E" stroke-width="7" stroke-linecap="round"><path d="M48 38V58"/><path d="M48 71.5V71.6"/></g>') }[state] });
