/* Accès des agents IA — GROUPE ATC
 * Versions Markdown des pages, serveur MCP en lecture seule (site/api/mcp.php),
 * carte MCP (/.well-known/mcp/server-card.json) et outils WebMCP (site/webmcp.js).
 * Règle : uniquement des faits déjà publiés (data/*.json). Aucun outil n'envoie de demande.
 */
import { readFileSync } from 'node:fs';
import TurndownService from 'turndown';
import { DEPARTEMENTS } from './seo.mjs';
import { tradePage } from './trades-content.mjs';
const json = p => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const services = json('../data/services.json');
const legal = json('../data/legal.json');

export const MCP_VERSION = '1.0.0';
export const mdFile = file => file.replace(/\.html$/, '.md');

/* --- Markdown ------------------------------------------------------------ */
const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
// Retirés : éléments interactifs ou décoratifs, sans information utile hors du navigateur.
const DROPPED = new Set(['SCRIPT', 'STYLE', 'SVG', 'FORM', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'LABEL', 'IMG', 'FIGCAPTION']);
turndown.addRule('masque', { filter: n => DROPPED.has(n.nodeName.toUpperCase()) || n.hasAttribute('hidden') || n.hasAttribute('data-idf-map') || n.getAttribute('aria-hidden') === 'true', replacement: () => '' });
turndown.addRule('question', { filter: 'summary', replacement: t => `\n\n### ${t.trim()}\n\n` });
// Tableau « prestation / en pratique » : une puce par ligne, l'en-tête n'apporte rien hors du tableau.
turndown.addRule('entete', { filter: 'thead', replacement: () => '' });
turndown.addRule('ligne', { filter: 'tr', replacement: t => `\n- ${t.trim()}` });
turndown.addRule('cellule', { filter: ['th', 'td'], replacement: (t, n) => n.nodeName === 'TH' ? `**${t.trim()}** : ` : t.trim() });
turndown.addRule('terme', { filter: 'dt', replacement: t => `\n- **${t.trim()}** : ` });
turndown.addRule('valeur', { filter: 'dd', replacement: t => `${t.trim()}\n` });
// Un lien qui enveloppe une carte (titres, paragraphes) doit tenir sur une seule ligne.
turndown.addRule('lien', {
  filter: n => n.nodeName === 'A' && n.getAttribute('href'),
  replacement: (t, n) => { const s = t.replace(/^#+\s*/gm, '').replace(/\s+/g, ' ').trim(); return s ? `[${s}](${n.getAttribute('href')})` : ''; },
});

export function pageMarkdown(config, page, body) {
  const base = `https://${config.domain}`;
  const html = body.replace(/href="\/(?!\/)/g, `href="${base}/`).replace(/href="#/g, `href="${base}/${page.file === 'index.html' ? '' : page.file}#`);
  const text = turndown.turndown(html.replace(/<br\s*\/?>/g, ' ').replace(/<\/(strong|span)>(?=<(?:span|strong))/g, '</$1> '))
    .replace(/^(\s*\d+\.)\s+0\d\s*\n\s*\n\s+/gm, '$1 ')   // « 1. 01 / ### Titre » -> « 1. ### Titre »
    .replace(/^\s*(\d+\.|-|0\d)[ \t]*$/gm, '')               // puces et numéros décoratifs vides
    .replace(/^(\s*\d+\.)\s+0\d\s*(?=\*\*)/gm, '$1 ')
    .replace(/^(\s*-) {2,}/gm, '$1 ').replace(/\)\[/g, ') [')
    .replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
  return `${text}\n\n---\n\n${config.brand} (anciennement ${config.formerBrand}) · Siège social : ${config.address} · Bureau : ${config.officeAddress} · [${config.phoneDisplay}](tel:${config.phone}) · [${config.email}](mailto:${config.email})\n\nPage d’origine : ${base}/${page.file === 'index.html' ? '' : page.file} · Plan pour agents : ${base}/llms.txt\n`;
}

/* --- Outils -------------------------------------------------------------- */
const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const schema = (properties = {}, required = []) => ({ type: 'object', properties, ...(required.length ? { required } : {}), additionalProperties: false });

export function mcpData(config) {
  const base = `https://${config.domain}`;
  const trades = [...services.families.map(f => f.formValue), 'Plusieurs métiers'];
  return {
    serverInfo: { name: 'groupe-atc', title: config.brand, version: MCP_VERSION },
    instructions: `Informations publiques de ${config.brand} (anciennement ${config.formerBrand}), maintenance multitechnique, dépannage et travaux en Île-de-France. Lecture seule : aucune demande n’est envoyée ; la personne valide et envoie elle-même le formulaire de devis.`,
    tools: [
      { name: 'get_company_info', title: 'Identité et coordonnées', description: 'Identité légale, coordonnées, zone d’intervention et engagements publiés de GROUPE ATC (ex-ANELEC).', inputSchema: schema(), annotations: readOnly },
      { name: 'list_services', title: 'Prestations', description: 'Liste les métiers et prestations de GROUPE ATC ainsi que les formules de maintenance proposées.', inputSchema: schema(), annotations: readOnly },
      { name: 'check_service_area', title: 'Zone d’intervention', description: 'Indique si un code postal français se trouve dans la zone d’intervention (Île-de-France).', inputSchema: schema({ code_postal: { type: 'string', pattern: '^[0-9]{5}$', description: 'Code postal à 5 chiffres, ex. 94000' } }, ['code_postal']), annotations: readOnly },
      { name: 'prepare_quote_link', title: 'Préparer une demande de devis', description: 'Construit un lien vers le formulaire de devis prérempli. N’envoie rien : la personne complète ses coordonnées et envoie la demande elle-même.', inputSchema: schema({
        besoin: { type: 'string', enum: ['Dépannage', 'Travaux', 'Maintenance', 'Partenariat'], description: 'Nature du besoin' },
        metier: { type: 'string', enum: trades, description: 'Métier concerné' },
        profil: { type: 'string', enum: ['Professionnel', 'Particulier'], description: 'Type de client' },
        formule: { type: 'string', enum: config.plans.map(p => p.name), description: 'Formule de maintenance à étudier (implique besoin = Maintenance)' },
        urgent: { type: 'boolean', description: 'Intervention urgente' },
      }, ['besoin']), annotations: readOnly },
    ],
    company: {
      nom: config.brand, anciennementConnuSous: config.formerBrand, formeJuridique: legal.legalFormFull, siren: legal.siren, siret: legal.headquartersSiret, tva: legal.vatNumber,
      siegeSocial: config.address, bureau: config.officeAddress, telephone: config.phone, courriel: config.email, site: `${base}/`,
      zone: DEPARTEMENTS.map(([code, nom]) => ({ code, nom })),
      engagements: config.keyCommitments.map(k => `${k.value} ${k.label}`), ficheOfficielle: legal.sources.official, mentionsLegales: `${base}/mentions-legales.html`,
    },
    services: {
      metiers: services.families.map(f => ({ metier: f.title, prestations: f.items, ...(f.note ? { note: f.note } : {}), url: `${base}/${tradePage(f.id).file}` })),
      formulesMaintenance: config.plans.map(p => ({ nom: p.name, visitesParAn: p.frequency, heuresParVisite: p.hoursPerVisit, pour: p.audience })),
      noteMaintenance: 'Propositions adaptées après audit ; seuls le devis et les conditions signées engagent.',
    },
    contactUrl: `${base}/contact.html`,
  };
}

/** Carte MCP au format SEP-1649, complétée par les champs à plat de la proposition qui lui succède (name, version, remotes). */
export function serverCard(config) {
  const base = `https://${config.domain}`, data = mcpData(config), url = `${base}/mcp`;
  return {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    name: `${config.domain.split('.').reverse().join('.')}/${data.serverInfo.name}`, title: config.brand, version: MCP_VERSION,
    protocolVersion: '2025-11-25', serverInfo: data.serverInfo,
    description: 'Services, zone d’intervention, coordonnées et devis de GROUPE ATC (lecture seule).',
    websiteUrl: `${base}/`, documentationUrl: `${base}/llms.txt`, url,
    transport: { type: 'streamable-http', endpoint: url },
    remotes: [{ type: 'streamable-http', url, supportedProtocolVersions: ['2025-11-25', '2025-06-18', '2025-03-26'] }],
    capabilities: { tools: {} }, authentication: { required: false, schemes: [] },
    instructions: data.instructions, tools: data.tools,
  };
}

export function webmcpJs(config) {
  return `/* Généré par build.mjs (src/agents.mjs) — ne pas modifier à la main.
   Outils WebMCP : enregistrés au chargement si le navigateur prend en charge l'API ; exécutés par /mcp. */
(()=>{
  // Chrome a déplacé l'API de navigator vers document : les deux emplacements sont pris en charge.
  const contexts=new Set([document.modelContext,navigator.modelContext].filter(c=>typeof c?.registerTool==='function'));
  if(!contexts.size)return;
  const tools=${JSON.stringify(mcpData(config).tools).replace(/</g, '\\u003c')};
  const call=async(name,args)=>{
    const r=await fetch('/mcp',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args||{}}})});
    const j=await r.json();
    if(j.error)throw new Error(j.error.message);
    return j.result;
  };
  for(const context of contexts)for(const tool of tools){
    // Un doublon (même registre sous deux noms) est refusé par le navigateur : sans conséquence.
    try{Promise.resolve(context.registerTool({...tool,execute:args=>call(tool.name,args)})).catch(()=>{})}catch{}
  }
})();
`;
}
