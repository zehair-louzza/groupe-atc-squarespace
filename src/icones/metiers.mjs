/* Dessins originaux GROUPE ATC, grille 96 × 96, à l'intérieur de la maison du logo.
 * color : couleur du logo (j jaune, r rouge, v vert) ; glint : position du reflet sur l'outil ; accentGlint : sur la couleur.
 * tool : pièces de l'outil, de l'arrière vers l'avant (move : mouvement défini dans theme.css, lit : s'allume, flat : demi-relief). */
export const TRADE_DRAWINGS = {
  // Ampoule, éclair détouré
  electricite: { color: 'j', accentMove: 'eclair', glint: 63,
    tool: [
      { lit: true, art: '<path fill-rule="evenodd" d="M48 25.5A18.5 18.5 0 0 0 35.8 57.9C39.2 60.9 40.7 63.4 41 66.5H55C55.3 63.4 56.8 60.9 60.2 57.9A18.5 18.5 0 0 0 48 25.5ZM53.0 32.8L50.3 31.6L38.8 48.3L40.0 50.7L45.1 50.7L42.8 61.2L45.5 62.4L57.2 45.6L56.0 43.2L50.8 43.2Z"/>' },
      { art: '<rect x="41" y="68.8" width="14" height="3" rx="1.5"/><rect x="42" y="73.9" width="12" height="3" rx="1.5"/><path d="M44.5 79h7a3.5 2.5 0 0 1-7 0Z"/>' }],
    accent: '<path d="M51.5 32.5 40 49.2H47L44.3 61.5 56 44.7H48.9Z"/>' },
  // Robinet et goutte
  plomberie: { color: 'v', accentMove: 'goutte', glint: 66, accentGlint: 99.5,
    tool: [
      { art: '<rect x="24" y="38" width="4.5" height="21" rx="1.5"/><path d="M30.3 43.5H38.5C39 41.3 40 40 41.3 39H50.7C52 40 53 41.3 53.5 43.5H57C65.5 43.5 71 49 71 57.5V60H61V58.2C61 55 59.3 53.5 56.3 53.5H30.3Z"/><path d="M35.5 27.5H56.5A2.25 2.25 0 0 1 56.5 32H48V34H50.5V37.2H41.5V34H44V32H35.5A2.25 2.25 0 0 1 35.5 27.5Z"/><rect x="59.5" y="61.7" width="13" height="3" rx="1.2"/>' }],
    accent: '<path d="M66 66.8C69.6 71.3 71.3 74 71.3 76.7A5.3 5.3 0 0 1 60.7 76.7C60.7 74 62.4 71.3 66 66.8Z"/>' },
  // Cadenas, entrée de clé détourée
  serrurerie: { color: 'r', glint: 74,
    tool: [
      { move: 'anse', art: '<path d="M35 49V41.5A13 13 0 0 1 61 41.5V49H55.8V41.5A7.8 7.8 0 0 0 40.2 41.5V49Z"/>' },
      { art: '<path fill-rule="evenodd" d="M31 50.8H65A3 3 0 0 1 68 53.8V74A5 5 0 0 1 63 79H33A5 5 0 0 1 28 74V53.8A3 3 0 0 1 31 50.8ZM48 55.5A6.1 6.1 0 0 1 52 66.2L53.700 74.5H42.300L44 66.2A6.1 6.1 0 0 1 48 55.5Z"/>' }],
    accent: '<path d="M48 57A4.6 4.6 0 0 1 50.3 65.6L51.8 73H44.2L45.7 65.6A4.6 4.6 0 0 1 48 57Z"/>' },
  // Rouleau et peinture, une seule coulure
  renovation: { color: 'v', accentMove: 'peinture', glint: 60, accentGlint: 73,
    tool: [
      { move: 'rouleau', art: '<rect x="25" y="32" width="3" height="12" rx="1.2"/><rect x="29.7" y="30.5" width="29" height="15" rx="1.8"/><rect x="60.4" y="32" width="3" height="12" rx="1.2"/><path d="M64.6 36.6H70.5A2.5 2.5 0 0 1 73 39.1V50.5A2.5 2.5 0 0 1 70.5 53H68.7V57.5H66V52.8A2.5 2.5 0 0 1 68.5 50.3H70.3V39.3H64.6Z"/><path d="M65.8 59H69A1.5 1.5 0 0 1 70.5 60.5L71.2 75.5A3 3 0 0 1 68.2 78.6H66.6A3 3 0 0 1 63.6 75.5L64.3 60.5A1.5 1.5 0 0 1 65.8 59Z"/>' }],
    accent: '<path d="M30.5 47.3H58V66.5A1.5 1.5 0 0 1 56.5 68H43.6C41.3 68 41.1 69.9 41.1 71.6V76.2A2.3 2.3 0 0 1 36.5 76.2V71.6C36.5 69.9 36.3 68 34 68H32A1.5 1.5 0 0 1 30.5 66.5Z"/>' },
  // Truelle sur un mur, une brique rouge
  maconnerie: { color: 'r', accentMove: 'brique', glint: 59, accentGlint: 80,
    tool: [
      { move: 'truelle', art: '<g transform="translate(46.3 57.6) scale(1.1) translate(-48 -56.5)"><path d="M28.9 51.6C28 52.4 28.4 53.3 29.6 53.1L50.4 53.1C52.6 53 54.1 51.1 53.2 49.1L47.7 36.7C46.8 34.7 44.3 34.6 42.8 36.1Z"/><path d="M51.1 41.1L55.7 39.1L56.8 41.6L52.2 43.7Z"/><path d="M56.3 37.3L67 32.5A2.8 2.8 0 0 1 69.2 37.6L58.5 42.4Z"/></g>' },
      { flat: true, art: '<rect x="23" y="60" width="15" height="9" rx="1"/><rect x="58" y="60" width="15" height="9" rx="1"/><rect x="23" y="71" width="6.5" height="9" rx="1"/><rect x="31.5" y="71" width="15.5" height="9" rx="1"/><rect x="49" y="71" width="15.5" height="9" rx="1"/><rect x="66.5" y="71" width="6.5" height="9" rx="1"/>' }],
    accent: '<rect x="40" y="60" width="16" height="9" rx="1"/>' },
  // Scie et planche
  menuiserie: { color: 'j', glint: 71, accentGlint: 88,
    tool: [
      { move: 'scie', art: '<path d="M21.1 52.7 53.6 37.5L57 58.7L53.5 55 51.3 59.6L47.8 55.9 45.6 60.5L42.1 56.8 39.9 61.4L36.4 57.7 34.3 62.3L30.8 58.6 28.6 63.2L25.1 59.5 22.4 61.1Z"/><path fill-rule="evenodd" d="M55.2 35.7L63.7 34.3C68.2 33.6 71.3 35.7 72.5 40L75.4 50.2C76.7 55.1 74.6 58.4 70.2 59.1L59.1 60.9ZM61.8 41.2L63.8 53.6L67.2 53C69.2 52.7 69.9 51.6 69.4 49.6L67.5 42.9C67.1 41.2 66 40.6 64.5 40.8Z"/>' }],
    accent: '<path d="M23 70H42.5V75.5H44.5V70H73A1.5 1.5 0 0 1 74.5 71.5V77.5A1.5 1.5 0 0 1 73 79H23A1.5 1.5 0 0 1 21.5 77.5V71.5A1.5 1.5 0 0 1 23 70Z"/>' },
};
