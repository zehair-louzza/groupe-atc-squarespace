/* Dessins originaux GROUPE ATC, grille 96 × 96, à l'intérieur de la maison du logo. currentColor = outil, .acc = couleur du métier. */
export const TRADE_DRAWINGS = {
  // Ampoule, éclair en filament
  electricite: '<path fill="currentColor" d="M48 30a17 17 0 0 0-10 30.800c1.600 1.200 2.500 2.700 2.500 4.200h15c0-1.500.9-3 2.500-4.200A17 17 0 0 0 48 30Z"/><path fill="currentColor" d="M41 68h14v3.500H41zM43.500 74h9a4.500 4 0 0 1-9 0Z"/><path class="acc" d="M50.500 35 40.500 49h6.300l-1.800 10.500L55.500 45h-6.300z"/>',
  // Robinet et goutte
  plomberie: '<path fill="currentColor" d="M32 33h20a3 3 0 0 1 0 6h-6.500v5H54a14 14 0 0 1 14 14v3H57v-2a4 4 0 0 0-4-4H30v4h-7V40h7v4h8.500v-5H32a3 3 0 0 1 0-6Z"/><path class="acc" d="M62.500 64.500c3.200 4.200 5 6.600 5 9a5 5 0 0 1-10 0c0-2.400 1.800-4.800 5-9Z"/>',
  // Cadenas, entrée de clé
  serrurerie: '<path fill="none" stroke="currentColor" stroke-width="6" d="M37.500 51v-8a10.500 10.500 0 0 1 21 0v8"/><rect x="29" y="49" width="38" height="27" rx="5" fill="currentColor"/><path class="acc" d="M48 54.500a4.800 4.800 0 0 1 2.500 8.900l1.300 7.100h-7.600l1.300-7.100a4.800 4.800 0 0 1 2.500-8.900Z"/>',
  // Rouleau et bande de peinture fraîche
  renovation: '<g transform="translate(4.500 7.500) scale(.9)"><path class="acc" d="M27 47h34v14a3 3 0 0 1-6 0v-3a2.500 2.500 0 0 0-5 0v10a3.500 3.500 0 0 1-7 0V58a2.500 2.500 0 0 0-5 0v2a5.500 5.500 0 0 1-11 0Z"/><rect x="24" y="33" width="40" height="15" rx="4" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round" d="M66 40h6v14h-7v6"/><rect x="61" y="60" width="8" height="17" rx="3" fill="currentColor"/></g>',
  // Mur, la brique que l'on pose
  maconnerie: '<g fill="currentColor"><rect x="23" y="65" width="15" height="11" rx="1.500"/><rect x="40.500" y="65" width="15" height="11" rx="1.500"/><rect x="58" y="65" width="15" height="11" rx="1.500"/><rect x="23" y="51.500" width="7" height="11" rx="1.500"/><rect x="32.500" y="51.500" width="15" height="11" rx="1.500"/><rect x="50" y="51.500" width="15" height="11" rx="1.500"/><rect x="67.500" y="51.500" width="5.500" height="11" rx="1.500"/><rect x="23" y="38" width="15" height="11" rx="1.500"/></g><rect class="acc" x="43" y="30" width="18" height="13" rx="1.500" transform="rotate(-12 52 36.500)"/>',
  // Scie et planche
  menuiserie: '<rect class="acc" x="22" y="66" width="51" height="10" rx="2"/><path fill="currentColor" d="M22 47.500 56 38v22l-3.400-3.500-3.400 3.500-3.400-3.500-3.400 3.500-3.400-3.500-3.400 3.500-3.400-3.500-3.400 3.500-3.400-3.500L22 60z"/><path fill="currentColor" fill-rule="evenodd" d="M58 35h9a7 7 0 0 1 7 7v13a7 7 0 0 1-7 7h-9Zm5.500 7.500v12H66a2.500 2.500 0 0 0 2.500-2.500v-7a2.500 2.500 0 0 0-2.500-2.500Z"/>',
};
