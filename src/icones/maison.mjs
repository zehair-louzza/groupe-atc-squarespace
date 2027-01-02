/* Icône de marque : la maison aux trois traits du logo, l'outil à l'intérieur, un seul reflet parallèle au pan gauche du toit.
 * L'outil suit --tool ; --glint et --glint-2 règlent la force du reflet (plus léger sur fond sombre, pour garder un blanc franc). */
import { TRADE_DRAWINGS } from './metiers.mjs';
const START = 30, END = 122, NORMAL = [.645, .764];
const round = n => +n.toFixed(3);
const at = t => round((t - START) / (END - START));
const AXIS = `x1="${round(NORMAL[0] * START)}" y1="${round(NORMAL[1] * START)}" x2="${round(NORMAL[0] * END)}" y2="${round(NORMAL[1] * END)}"`;
const COLORS = { j: ['#FDD23C', '#FFE57A', '#F2B90F'], r: ['#FF5757', '#FF9C94', '#E23A40'], v: ['#00BF63', '#7FE6AF', '#009A50'] };
let count = 0;

export const houseIcon = (name, size, glyph) => {
  const art = TRADE_DRAWINGS[name];
  const id = `hi${++count}`;
  const edge = art?.glint ?? 66;
  const gradient = (key, stops, extra = '') => `<linearGradient id="${id}${key}" gradientUnits="userSpaceOnUse" ${AXIS}${extra}>${stops}</linearGradient>`;
  const color = (t, c) => `<stop offset="${at(t)}" stop-color="${c}"/>`;
  const shine = ([base, light, deep], t) => color(t - 18, base) + color(t, light) + color(t + 1.1, base) + color(END, deep);
  const tool = (t, v) => `<stop offset="${at(t)}" style="stop-color:var(--tool,#232323)${v ? `;stop-opacity:var(${v})` : ''}"/>`;
  const green = ([base, light, deep]) => color(96, base) + color(108, light) + color(109.1, base) + color(END, deep);
  // Les glyphes Phosphor sont réduits : le reflet reçoit la transformation inverse pour garder le même angle
  const scale = .195, dx = 23, dy = 30;
  const defs = gradient('t', tool(edge - 20) + tool(edge, '--glint') + tool(edge + 1.1) + tool(edge + 2.4) + tool(edge + 3, '--glint-2') + tool(edge + 4, '--glint-2') + tool(edge + 4.6), art ? '' : ` gradientTransform="scale(${round(1 / scale)}) translate(-${dx} -${dy})"`)
    + gradient('j', shine(COLORS.j, edge)) + gradient('r', shine(COLORS.r, edge)) + gradient('v', green(COLORS.v))
    + (art ? gradient('a', shine(COLORS[art.color], art.accentGlint ?? edge)) : '');
  const house = `<g fill="none" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path stroke="url(#${id}j)" d="M20.500 32 9.500 41.300V87H37"/><path stroke="url(#${id}r)" d="M31.500 22.700 48 8.700 86.500 41.300V70"/><path stroke="url(#${id}v)" d="M48 87H76.500L86.500 80"/><path stroke="#fff" stroke-width=".9" stroke-opacity=".9" d="M33.500 21 46.800 9.700"/></g>`;
  const drawing = art
    ? `<g transform="translate(48 56) scale(.95) translate(-48 -55.500)"><g fill="url(#${id}t)">${art.tool}</g>${art.accent.replace(/<(path|rect) /, `<$1 fill="url(#${id}a)" `)}</g>`
    : `<g transform="translate(${dx} ${dy}) scale(${scale})" fill="url(#${id}t)">${glyph}</g>`;
  return `<svg class="house-icon house-${name}" width="${size}" height="${size}" viewBox="0 0 96 96" aria-hidden="true" focusable="false"><defs>${defs}</defs>${house}<g class="tool">${drawing}</g></svg>`;
};
