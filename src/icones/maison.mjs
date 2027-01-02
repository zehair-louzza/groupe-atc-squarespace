/* Icône de marque : la maison aux trois traits du logo, l'outil à l'intérieur, un seul reflet parallèle au pan gauche du toit.
 * L'outil suit --tool ; --glint et --glint-2 règlent la force du reflet (plus léger sur fond sombre, pour garder un blanc franc). * À partir de RELIEF_FROM pixels, léger relief : formes galbées et traits de la maison bombés. En dessous, il ne se lit pas et ternit l'outil : dessin plat. */
import { TRADE_DRAWINGS } from './metiers.mjs';
const START = 30, END = 122, NORMAL = [.645, .764];
const round = n => +n.toFixed(3);
const at = t => round((t - START) / (END - START));
const AXIS = `x1="${round(NORMAL[0] * START)}" y1="${round(NORMAL[1] * START)}" x2="${round(NORMAL[0] * END)}" y2="${round(NORMAL[1] * END)}"`;
const COLORS = { j: ['#FDD23C', '#FFE57A', '#F2B90F'], r: ['#FF5757', '#FF9C94', '#E23A40'], v: ['#00BF63', '#7FE6AF', '#009A50'] };
const SHADES = { j: '#CF9500', r: '#BF2F38', v: '#00813F' };
const RELIEF_FROM = 64;
const WALLS = [['j', 'M20.5 32 9.5 41.3V87H37'], ['r', 'M31.5 22.7 48 8.7 86.5 41.3V70'], ['v', 'M48 87H76.5L86.5 80']];
let count = 0;

const stop = (offset, color, opacity) => `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`;
const dome = (id, shade, strength) => `<radialGradient id="${id}" cx=".3" cy=".2" r=".95">${stop(0, '#fff', .32)}${stop(.45, '#fff', 0)}${stop(.5, shade, 0)}${stop(1, shade, strength)}</radialGradient>`;

export const houseIcon = (name, size, glyph) => {
  const art = TRADE_DRAWINGS[name];
  const id = `hi${++count}`;
  const relief = size >= RELIEF_FROM;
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
    + (art ? gradient('a', shine(COLORS[art.color], art.accentGlint ?? edge)) : '')
    + (relief ? dome(`${id}d`, '#000', .26) + `<linearGradient id="${id}b" x2="1" y2="1">${stop(0, '#fff', .55)}${stop(.45, '#fff', 0)}</linearGradient>` + (art ? dome(`${id}e`, SHADES[art.color], .75) : '') : '');
  const strokes = WALLS.map(([k, d]) => `<path stroke="url(#${id}${k})" d="${d}"/>`).join('');
  const walls = relief
    ? WALLS.map(([k, d]) => `<path stroke="${SHADES[k]}" d="${d}"/>`).join('') + `<g stroke-width="2.7" transform="translate(-.2 -.35)">${strokes}</g><path stroke="#fff" stroke-width=".7" stroke-opacity=".28" transform="translate(-.5 -.9)" d="${WALLS.map(w => w[1]).join('')}"/>`
    : `${strokes}<path stroke="#fff" stroke-width=".9" stroke-opacity=".9" d="M33.5 21 46.8 9.7"/>`;
  const house = `<g fill="none" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${walls}</g>`;
  const moving = (move, content) => move ? `<g class="m-${move}">${content}</g>` : content;
  // Chaque pièce porte son galbe avec elle, pour pouvoir bouger sans se décaler
  const piece = ({ art: source, move, flat, lit }, i, width) => {
    const key = `${id}${'swx'[i]}`;
    return moving(move, `<g fill="url(#${id}t)"><g${relief ? ` id="${key}"` : ''}>${source}</g></g>`
      + (relief ? `<use href="#${key}" fill="url(#${id}d)" stroke="url(#${id}b)" stroke-width="${width}"${flat ? ' opacity=".5"' : ''}/>` : '')
      + (lit ? `<g class="m-lumiere" opacity="0">${source.replace('<path ', '<path fill="#FFC81E" ')}</g>` : ''));
  };
  const accent = attributes => art.accent.replace(/<(path|rect) /, `<$1 ${attributes} `);
  // Un mur est plat : ses briques ne reçoivent que la moitié du galbe
  const half = art?.tool.some(part => part.flat) ? ' opacity=".5"' : '';
  const drawing = art
    ? `<g transform="translate(48 56) scale(.95) translate(-48 -55.500)">${art.tool.map((part, n) => piece(part, n, .7)).join('')}${moving(art.accentMove, accent(`fill="url(#${id}a)"`) + (relief ? accent(`fill="url(#${id}e)" stroke="url(#${id}b)" stroke-width=".7"${half}`) : ''))}</g>`
    : `<g class="m-objet"><g transform="translate(${dx} ${dy}) scale(${scale})">${piece({ art: glyph }, 0, 3.6)}</g></g>`;
  return `<svg class="house-icon house-${name}" width="${size}" height="${size}" viewBox="0 0 96 96" aria-hidden="true" focusable="false"><defs>${defs}</defs>${house}<g class="tool">${drawing}</g></svg>`;
};
