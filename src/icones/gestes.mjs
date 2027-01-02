/* Gestes des icônes : une seule source, d'où build.mjs tire site/icones.css.
 * Une piste = [pièce, origine, [[ms, valeurs, courbe vers l'étape suivante], …]].
 * Valeurs : x, y (unités du dessin 96 × 96), r (degrés), s, sx, sy (échelle), o (opacité).
 * Règles : préparation, action, conséquence, retour exact au repos, puis le reflet commun. Aucune boucle sans fin. */
export const COURBES = {
  chute: 'cubic-bezier(.55,0,1,.45)', // ce qui tombe ou frappe
  outil: 'cubic-bezier(.65,0,.35,1)', // ce que la main guide
  amorti: 'cubic-bezier(.34,1.56,.64,1)', // retour après un choc, seulement
  pose: 'cubic-bezier(.2,0,0,1)', // ce qui se range
  elan: 'cubic-bezier(.16,1,.3,1)', // départ, préparation
  doux: 'cubic-bezier(.37,0,.63,1)', // balancement, lumière
};
// geste : au survol, au clavier, au toucher ; entree : version courte, à l'arrivée à l'écran
export const GESTES = {
  // Électricité : le courant suit les murs, atteint le culot, l’ampoule s’allume
  electricite: {
    duree: 1400, geste: [
      ['etincelle', '0px 0px', [[48, 'x:20.5 y:32 o:0 s:.4', 'lin'], [80, 'x:20.5 y:32 o:1 s:1', 'lin'], [152, 'x:9.5 y:41.3 s:1', 'lin'], [336, 'x:9.5 y:87 s:1', 'lin'], [432, 'x:37 y:87 s:1', 'lin'], [472, 'x:45 y:82 s:1.2', 'elan'], [520, 'x:46 y:80 s:.2 o:0']]],
      ['ampoule', '48px 67px', [[472, 'sx:1 sy:1', 'elan'], [520, 'sx:1.02 sy:.96', 'amorti'], [688, 'sx:1.035 sy:1.035', 'pose'], [880, 'sx:1 sy:1']]],
      ['eclair', '48px 47px', [[472, 's:1', 'elan'], [520, 's:.86', 'amorti'], [688, 's:1.08', 'pose'], [880, 's:1']]],
      ['culot', '48px 82px', [[456, 'sy:1', 'elan'], [520, 'sy:.9', 'amorti'], [688, 'sy:1']]],
      ['lueur', '', [[470, 'o:0', 'elan'], [580, 'o:1'], [900, 'o:1', 'pose'], [1150, 'o:0']]],
      ['halo', '48px 44px', [[470, 'o:0 s:.75', 'elan'], [640, 'o:.9 s:1.03', 'pose'], [900, 'o:.75 s:1', 'pose'], [1150, 'o:0 s:.92']]],
      ['reflet', '', [[970, 'x:-14 o:0', 'lin'], [1010, 'x:-6 o:.9', 'doux'], [1350, 'x:58 o:.9', 'lin'], [1390, 'x:66 o:0']]],
    ],
    dureeEntree: 700, entree: [
      ['ampoule', '48px 67px', [[0, 's:1', 'elan'], [90, 'sx:1.02 sy:.96', 'amorti'], [340, 's:1']]],
      ['culot', '48px 82px', [[0, 'sy:1', 'elan'], [90, 'sy:.9', 'amorti'], [340, 'sy:1']]],
      ['lueur', '', [[80, 'o:0', 'elan'], [180, 'o:1'], [380, 'o:1', 'pose'], [700, 'o:0']]],
    ],
  },
  // Plomberie : le croisillon tourne, la goutte tombe, éclabousse, une autre se forme
  plomberie: {
    duree: 1480, geste: [
      ['croisillon', '46px 32px', [[0, 'sx:1', 'elan'], [96, 'sx:1.06', 'outil'], [240, 'sx:.34', 'outil'], [376, 'sx:1', 'pose'], [848, 'sx:1', 'outil'], [960, 'sx:.34', 'outil'], [1080, 'sx:1']]],
      ['robinet', '24px 48px', [[184, 'y:0', 'elan'], [264, 'y:-.7', 'amorti'], [448, 'y:0']]],
      ['goutte', '66px 66.8px', [[0, 's:1 o:1', 'doux'], [176, 'sx:.9 sy:1.1', 'chute'], [344, 'y:3.8 sx:.82 sy:1.08', 'lin'], [384, 'y:14.6 sx:1.5 sy:.34', 'lin'], [432, 'y:16 sx:1.7 sy:.2 o:0', 'lin'], [480, 'y:-1.5 s:0 o:0', 'lin'], [488, 'y:-1.5 s:0 o:1', 'elan'], [768, 'y:-1.5 sx:.86 sy:.72', 'doux'], [896, 'y:-1.5 sx:.78 sy:1.02', 'chute'], [1008, 'y:.6 sx:.94 sy:1.05', 'amorti'], [1200, 's:1']]],
      ['onde', '66px 86px', [[344, 'sx:.2 o:0', 'lin'], [360, 'sx:.3 o:.7', 'elan'], [656, 'sx:1.9 o:0']]],
      ['ecla1', '', [[352, 'o:0', 'lin'], [360, 'o:1', 'elan'], [472, 'x:-7 y:-10', 'chute'], [592, 'x:-12 y:0', 'lin'], [624, 'x:-12 y:0 o:0']]],
      ['ecla2', '', [[352, 'o:0', 'lin'], [360, 'o:1', 'elan'], [456, 'x:5 y:-7', 'chute'], [552, 'x:9 y:0', 'lin'], [584, 'x:9 y:0 o:0']]],
      ['reflet', '', [[1050, 'x:-14 o:0', 'lin'], [1090, 'x:-6 o:.9', 'doux'], [1430, 'x:58 o:.9', 'lin'], [1470, 'x:66 o:0']]],
    ],
    dureeEntree: 760, entree: [
      ['goutte', '66px 66.8px', [[0, 's:0 y:-1.5 o:1', 'elan'], [320, 'y:-1.5 sx:.86 sy:.74', 'doux'], [440, 'y:-1.5 sx:.8 sy:1.02', 'chute'], [540, 'y:.6 sx:.94 sy:1.05', 'amorti'], [760, 's:1']]],
    ],
  },
  // Serrurerie : la clé entre et tourne, l’anse saute, puis tout se referme
  serrurerie: {
    duree: 1500, geste: [
      ['cle', '48px 62px', [[0, 'x:15 y:15 o:0', 'elan'], [64, 'x:10 y:10 o:1', 'elan'], [208, 'x:0 y:0', 'elan'], [272, 'r:-7', 'chute'], [432, 'r:58', 'amorti'], [544, 'r:52'], [704, 'r:52', 'outil'], [864, 'r:0'], [1008, 'r:0', 'chute'], [1152, 'x:12 y:12 o:1', 'lin'], [1200, 'x:15 y:15 o:0']]],
      ['anse', '58.4px 49px', [[400, 'y:0', 'elan'], [440, 'y:.8', 'elan'], [544, 'y:-6.5 r:3', 'amorti'], [688, 'y:-5.5 r:10', 'pose'], [832, 'y:-5.5 r:0', 'chute'], [944, 'y:.9', 'amorti'], [1072, 'y:0']]],
      ['corps', '48px 79px', [[416, 'sy:1', 'elan'], [472, 'sy:.975', 'amorti'], [624, 'sy:1'], [928, 'sy:1', 'elan'], [968, 'sx:1.015 sy:.95', 'amorti'], [1136, 'sy:1']]],
      ['reflet', '', [[1070, 'x:-14 o:0', 'lin'], [1110, 'x:-6 o:.9', 'doux'], [1450, 'x:58 o:.9', 'lin'], [1490, 'x:66 o:0']]],
    ],
    dureeEntree: 620, entree: [
      ['anse', '58.4px 49px', [[0, 'y:-5.5 r:8', 'pose'], [180, 'y:-5.5 r:0', 'chute'], [300, 'y:.9', 'amorti'], [480, 'y:0']]],
      ['corps', '48px 79px', [[280, 'sy:1', 'elan'], [330, 'sx:1.015 sy:.95', 'amorti'], [560, 'sy:1']]],
    ],
  },
  // Rénovation : le rouleau étale la peinture, la coulure s’allonge après coup
  renovation: {
    duree: 1420, geste: [
      ['rouleau', '', [[0, 'y:0', 'elan'], [112, 'y:-1.8', 'outil'], [384, 'y:7', 'doux'], [448, 'y:7', 'outil'], [784, 'y:-.8', 'pose'], [928, 'y:0']]],
      ['manche', '66px 40px', [[112, 'r:0', 'doux'], [256, 'r:3.5', 'doux'], [448, 'r:-4', 'doux'], [640, 'r:-3', 'doux'], [848, 'r:3', 'doux'], [1008, 'r:-1', 'doux'], [1152, 'r:0']]],
      ['grain', '', [[96, 'y:0 o:0', 'lin'], [144, 'y:0 o:1', 'outil'], [384, 'y:11', 'doux'], [448, 'y:11', 'outil'], [784, 'y:-4', 'lin'], [880, 'y:-5 o:0']]],
      ['peinture', '44px 68px', [[0, 'sy:1', 'elan'], [112, 'sy:1.087', 'outil'], [384, 'sy:.66', 'doux'], [448, 'sy:.66', 'outil'], [784, 'sy:1.039', 'pose'], [928, 'sy:1']]],
      ['coulure', '38.8px 66.5px', [[112, 'sy:1', 'outil'], [384, 'sy:.45', 'doux'], [688, 'sy:.5', 'chute'], [992, 'sy:1.22', 'doux'], [1216, 'sy:.97', 'doux'], [1360, 'sy:1']]],
      ['reflet', '', [[990, 'x:-14 o:0', 'lin'], [1030, 'x:-6 o:.9', 'doux'], [1370, 'x:58 o:.9', 'lin'], [1410, 'x:66 o:0']]],
    ],
    dureeEntree: 700, entree: [
      ['rouleau', '', [[0, 'y:7', 'outil'], [380, 'y:-.8', 'pose'], [540, 'y:0']]],
      ['peinture', '44px 68px', [[0, 'sy:.66', 'outil'], [380, 'sy:1.039', 'pose'], [540, 'sy:1']]],
      ['coulure', '38.8px 66.5px', [[0, 'sy:.45', 'doux'], [260, 'sy:.5', 'chute'], [520, 'sy:1.15', 'doux'], [700, 'sy:1']]],
    ],
  },
  // Maçonnerie : la brique tombe, le mur encaisse, deux coups de truelle
  maconnerie: {
    duree: 1500, geste: [
      ['brique', '48px 69px', [[0, 'y:0 o:1', 'elan'], [120, 'y:-3 r:-4 o:1', 'chute'], [256, 'y:-15 r:-9 o:0', 'lin'], [320, 'x:2 y:-24 r:9 o:0', 'lin'], [352, 'x:2 y:-21 r:9 o:1', 'chute'], [528, 'y:0 r:1', 'lin'], [568, 'sx:1.06 sy:.84', 'amorti'], [688, 's:1', 'lin'], [736, 'y:.7 sy:.96', 'amorti'], [848, 's:1', 'lin'], [896, 'y:.7 sy:.96', 'amorti'], [1008, 's:1']]],
      ['truelle', '60px 40px', [[160, 'x:0 y:0', 'elan'], [352, 'x:-3 y:-5 r:-9', 'pose'], [592, 'x:-2 y:-6 r:-12', 'chute'], [728, 'x:0 y:5 r:1', 'elan'], [800, 'x:0 y:-1 r:-5', 'chute'], [888, 'x:0 y:5 r:1', 'elan'], [1008, 'y:-1.5 r:-2', 'doux'], [1184, 'y:0 r:0']]],
      ['mortier', '48px 70px', [[240, 'sx:.75 o:0', 'pose'], [336, 'sx:.75 o:1', 'lin'], [528, 'sx:.75', 'elan'], [592, 'sx:1.08', 'pose'], [896, 'sx:1.1 o:1', 'pose'], [1136, 'sx:.9 o:0']]],
      ['brg', '', [[528, 'x:0', 'elan'], [576, 'x:-1.1', 'amorti'], [768, 'x:0']]],
      ['brd', '', [[528, 'x:0', 'elan'], [576, 'x:1.1', 'amorti'], [768, 'x:0']]],
      ['mur', '48px 80px', [[528, 'sy:1', 'elan'], [576, 'sy:.94', 'amorti'], [768, 'sy:1']]],
      ['pous1', '', [[528, 'o:0', 'lin'], [544, 'o:1', 'elan'], [720, 'x:-9 y:-6', 'chute'], [864, 'x:-13 y:1 o:0']]],
      ['pous2', '', [[528, 'o:0', 'lin'], [544, 'o:1', 'elan'], [704, 'x:9 y:-5', 'chute'], [848, 'x:12 y:1 o:0']]],
      ['reflet', '', [[1070, 'x:-14 o:0', 'lin'], [1110, 'x:-6 o:.9', 'doux'], [1450, 'x:58 o:.9', 'lin'], [1490, 'x:66 o:0']]],
    ],
    dureeEntree: 620, entree: [
      ['brique', '48px 69px', [[0, 'y:-14 r:6 o:0', 'chute'], [40, 'y:-13.5 r:6 o:1', 'chute'], [240, 'y:0 r:1', 'lin'], [285, 'sx:1.06 sy:.84', 'amorti'], [480, 's:1']]],
      ['brg', '', [[240, 'x:0', 'elan'], [290, 'x:-1.1', 'amorti'], [520, 'x:0']]],
      ['brd', '', [[240, 'x:0', 'elan'], [290, 'x:1.1', 'amorti'], [520, 'x:0']]],
      ['mur', '48px 80px', [[240, 'sy:1', 'elan'], [290, 'sy:.94', 'amorti'], [520, 'sy:1']]],
    ],
  },
  // Menuiserie : trois allers-retours de scie, la chute bascule, les pièces s’ajustent
  menuiserie: {
    duree: 1560, geste: [
      ['scie', '60px 50px', [[0, 'x:0 y:0', 'elan'], [112, 'x:4 y:1 r:-3', 'outil'], [232, 'x:6 y:9.5 r:-1', 'outil'], [344, 'x:-4 y:10', 'outil'], [456, 'x:6 y:11', 'outil'], [560, 'x:-6 y:12', 'outil'], [664, 'x:6 y:13', 'outil'], [768, 'x:-7 y:14.5 r:1', 'elan'], [944, 'x:3 y:-2 r:-5', 'doux'], [1136, 'x:0 y:0']]],
      ['plein', '43.5px 79px', [[0, 'sy:1 o:0', 'lin'], [96, 'sy:1 o:1', 'lin'], [240, 'sy:1', 'doux'], [344, 'sy:.8', 'doux'], [456, 'sy:.6', 'doux'], [560, 'sy:.42', 'doux'], [664, 'sy:.24', 'chute'], [768, 'sy:0 o:1', 'lin'], [776, 'sy:0 o:0']]],
      ['pont', '', [[0, 'o:1'], [760, 'o:1', 'lin'], [776, 'o:0'], [1136, 'o:0', 'lin'], [1168, 'o:1']]],
      ['pld', '74.5px 79px', [[760, 'x:0', 'chute'], [848, 'x:2 y:1 r:-3.5', 'amorti'], [976, 'x:2.4 y:0 r:0', 'doux'], [1056, 'x:2.4', 'chute'], [1152, 'x:-.5', 'amorti'], [1296, 'x:0']]],
      ['plg', '', [[1136, 'x:0', 'elan'], [1176, 'x:-.8', 'amorti'], [1312, 'x:0']]],
      ['sci1', '', [[320, 'o:0', 'lin'], [336, 'o:1', 'chute'], [496, 'x:-4 y:5 o:1', 'lin'], [528, 'x:-4 y:6 o:0']]],
      ['sci2', '', [[432, 'o:0', 'lin'], [448, 'o:1', 'chute'], [608, 'x:5 y:5 o:1', 'lin'], [640, 'x:5 y:6 o:0']]],
      ['sci3', '', [[552, 'o:0', 'lin'], [568, 'o:1', 'chute'], [744, 'x:-7 y:5 o:1', 'lin'], [776, 'x:-7 y:6 o:0']]],
      ['reflet', '', [[1130, 'x:-14 o:0', 'lin'], [1170, 'x:-6 o:.9', 'doux'], [1510, 'x:58 o:.9', 'lin'], [1550, 'x:66 o:0']]],
    ],
    dureeEntree: 760, entree: [
      ['scie', '60px 50px', [[0, 'x:6 y:7', 'outil'], [180, 'x:-5 y:8.5', 'outil'], [340, 'x:6 y:9.5', 'elan'], [560, 'x:1 y:-1.5 r:-3', 'doux'], [760, 'x:0 y:0']]],
    ],
  },
  // Autres icônes : l'outil avance, la maison recule, le même reflet passe
  objet: {
    duree: 760, geste: [
      ['maison', '48px 52px', [[0, 's:1', 'pose'], [300, 'x:-.8 y:-.4 s:.985', 'pose'], [760, 's:1']]],
      ['outil', '48px 52px', [[0, 's:1', 'pose'], [300, 'x:.8 y:-.6 s:1.03', 'pose'], [760, 's:1']]],
      ['reflet', '', [[120, 'x:-14 o:0', 'lin'], [180, 'x:-8 o:1', 'doux'], [620, 'x:58 o:1', 'lin'], [680, 'x:66 o:0']]],
    ],
  },
};
// États du formulaire, toujours accompagnés d'un texte
export const ETATS = {
  loading: {
    duree: 1200, cycles: 4, pistes: [
      ['mj', '', [[0, 'o:.22'], [0, 'o:.22', 'pose'], [200, 'o:1', 'pose'], [620, 'o:.22']]],
      ['mr', '', [[0, 'o:.22'], [260, 'o:.22', 'pose'], [460, 'o:1', 'pose'], [880, 'o:.22']]],
      ['mv', '', [[0, 'o:.22'], [520, 'o:.22', 'pose'], [720, 'o:1', 'pose'], [1140, 'o:.22']]],
    ],
  },
  success: {
    duree: 760, pistes: [
      ['mj', '', [[60, 'x:-3.5 y:1.75', 'amorti'], [380, 'x:0']]],
      ['mr', '', [[0, 'y:0', 'elan'], [130, 'y:-9', 'chute'], [270, 'y:.8', 'amorti'], [460, 'y:0']]],
      ['mv', '', [[60, 'x:3.5 y:1.75', 'amorti'], [380, 'x:0']]],
      ['ok', '', [[0, 'o:0'], [239, 'o:0', 'lin'], [240, 'o:1']]],
      ['ok1', '33px 57px', [[240, 's:0', 'chute'], [340, 's:1']]],
      ['ok2', '43.5px 67.5px', [[330, 's:0', 'amorti'], [640, 's:1']]],
    ],
  },
  error: {
    duree: 700, pistes: [
      ['mr', '86px 70px', [[60, 'r:0', 'elan'], [200, 'y:-3.5 r:7', 'chute'], [340, 'y:0 r:4', 'amorti'], [620, 'y:-0.8 r:4.5']]],
      ['ko', '48px 60px', [[140, 'o:0 y:-3', 'amorti'], [420, 'o:1 y:0']]],
    ],
  },
};

const lire = s => Object.fromEntries(s.split(' ').map(x => { const [k, v] = x.split(':'); return [k, +v]; }));
function compiler(selecteur, prefixe, pistes, duree, cycles = 1) {
  let regles = '', images = '';
  for (const [piece, origine, etapes] of pistes) {
    const nom = `${prefixe}-${piece}`, P = etapes.map(([ms, v, c]) => ({ ms, v: lire(v), c }));
    const cles = new Set(P.flatMap(p => Object.keys(p.v))), bouge = ['x', 'y', 'r', 's', 'sx', 'sy'].some(k => cles.has(k));
    let opacite = 1;
    images += `@keyframes ${nom}{${P.map(({ ms, v, c }, i) => {
      const pas = [+(ms / duree * 100).toFixed(2)], css = [], s = v.s ?? 1;
      if (i === 0 && ms > 0) pas.unshift(0);
      if (i === P.length - 1 && ms < duree) pas.push(100);
      // L'opacité garde sa dernière valeur, le reste revient au repos quand il n'est pas précisé
      opacite = v.o ?? opacite;
      if (bouge) css.push(`transform:translate(${v.x ?? 0}px,${v.y ?? 0}px) rotate(${v.r ?? 0}deg) scale(${+(s * (v.sx ?? 1)).toFixed(3)},${+(s * (v.sy ?? 1)).toFixed(3)})`);
      if (cles.has('o')) css.push(`opacity:${opacite}`);
      if (c) css.push(`animation-timing-function:${c === 'lin' ? 'linear' : `var(--m-${c})`}`);
      return `${pas.map(p => p + '%').join(',')}{${css.join(';')}}`;
    }).join('')}}\n`;
    regles += `${selecteur} .p-${piece}{animation:${nom} ${duree}ms linear var(--d,0ms) ${cycles} ${cycles > 1 ? 'backwards' : 'both'}${origine ? `;transform-origin:${origine}` : ''}}\n`;
  }
  return [regles, images];
}
export function iconesCss() {
  const blocs = [];
  for (const [n, g] of Object.entries(GESTES)) {
    blocs.push(compiler(`.house-${n}.play`, n, g.geste, g.duree));
    if (g.entree) blocs.push(compiler(`.house-${n}.enter`, `${n}-e`, g.entree, g.dureeEntree));
  }
  for (const [n, e] of Object.entries(ETATS)) blocs.push(compiler(`.house-icon[data-state=${n}]`, n, e.pistes, e.duree, e.cycles));
  return `/* Produit par build.mjs depuis src/icones/gestes.mjs : ne pas modifier ici. */
.house-icon{overflow:visible;${Object.entries(COURBES).map(([k, v]) => `--m-${k}:${v}`).join(';')}}
.house-icon[data-state=success] .p-ok,.house-icon[data-state=error] .p-ko{opacity:1}
.house-icon[data-state=error] .p-mr{transform:rotate(4deg);transform-origin:86px 70px}
@media screen and (prefers-reduced-motion:no-preference){
.house-icon.enter.is-waiting [class^=p-]{animation-play-state:paused}
${blocs.map(b => b[0]).join('')}}
${blocs.map(b => b[1]).join('')}`;
}
