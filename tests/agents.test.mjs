import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { pages } from '../build.mjs';
import { mcpData } from '../src/agents.mjs';
const read = p => fs.readFileSync(new URL('../site/' + p, import.meta.url), 'utf8');
const config = JSON.parse(fs.readFileSync(new URL('../data/site.json', import.meta.url)));

test('Markdown : une version propre par page, annoncée dans le HTML et les en-têtes', () => {
  const ht = read('.htaccess');
  for (const { file } of pages) {
    const md = read(file.replace('.html', '.md'));
    assert.equal((md.match(/^# /gm) || []).length, 1, file);
    assert.doesNotMatch(md, /<[a-z]|!\[|\]\(\/|undefined|^\s*\d+\.\s*$/m, file);
    assert.ok(md.includes(config.email), file);
    assert.ok(read(file).includes(`type="text/markdown" href="/${file.replace('.html', '.md')}"`), file);
    assert.ok(ht.includes(`<Files "${file}">`), file);
  }
  assert.doesNotMatch(ht, /^Header.*\\"/m, 'LiteSpeed enverrait les barres obliques');
  assert.match(ht, /^Header set Link '<\/llms\.txt>; rel="describedby"/m);
  assert.match(read('metiers.md'), /Recherche de fuite/);
});

test('Alias /about : redirigé vers la page du groupe', () => {
  assert.match(read('.htaccess'), /^RewriteRule \^\(\?:about\|a-propos\)\/\?\$ https:\/\/anelecgroupe\.com\/groupe\.html \[R=301,L\]$/m);
});

test('robots.txt : Content-Signal dans chaque groupe', () => {
  assert.equal((read('robots.txt').match(/^Content-Signal: search=yes, ai-input=yes, ai-train=yes$/gm) || []).length, 2);
});

test('Carte MCP : nom, version, adresse et capacités', () => {
  const card = JSON.parse(read('.well-known/mcp/server-card.json'));
  assert.equal(card.url, 'https://anelecgroupe.com/mcp');
  assert.equal(card.transport.endpoint, card.url);
  assert.match(card.name, /^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/);
  assert.ok(card.version && card.capabilities.tools && card.description.length <= 100);
  assert.deepEqual(card.tools, mcpData(config).tools);
});

test('WebMCP : outils enregistrés une fois par registre, sur toutes les pages', async () => {
  for (const { file } of pages) assert.ok(read(file).includes('src="/webmcp.js"'), file);
  const run = (doc, nav) => new Function('document', 'navigator', 'fetch', read('webmcp.js'))(doc, nav, async (u, o) => ({ json: async () => ({ result: { u, body: JSON.parse(o.body) } }) }));
  const registry = () => { const tools = []; return { tools, registerTool: t => { tools.push(t); } }; };
  run({}, {});
  const a = registry(); run({}, { modelContext: a }); assert.equal(a.tools.length, 4);
  const b = registry(); run({ modelContext: b }, { modelContext: b }); assert.equal(b.tools.length, 4);
  for (const t of b.tools) assert.ok(t.name && t.description && t.inputSchema && typeof t.execute === 'function');
  const res = await b.tools.find(t => t.name === 'check_service_area').execute({ code_postal: '94000' });
  assert.deepEqual(res.body.params, { name: 'check_service_area', arguments: { code_postal: '94000' } });
});

test('Serveur MCP : protocole, outils et refus', async t => {
  const php = spawn('php', ['-S', '127.0.0.1:8799', '-t', 'site'], { stdio: 'ignore' });
  const failed = await Promise.race([once(php, 'error').then(() => true), once(php, 'spawn').then(() => false)]);
  if (failed) return t.skip('php absent');
  t.after(() => php.kill());
  const post = (body, headers = {}) => fetch('http://127.0.0.1:8799/api/mcp.php', { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  for (let i = 0; i < 50; i++) { try { await post({}); break; } catch { await new Promise(r => setTimeout(r, 100)); } }
  const rpc = async (method, params) => (await post({ jsonrpc: '2.0', id: 7, method, params })).json();
  const call = async (name, args) => (await rpc('tools/call', { name, arguments: args })).result;
  assert.equal((await rpc('initialize', { protocolVersion: '2025-06-18' })).result.protocolVersion, '2025-06-18');
  assert.equal((await rpc('initialize', { protocolVersion: '1999-01-01' })).result.protocolVersion, '2025-11-25');
  assert.deepEqual((await rpc('tools/list')).result.tools, mcpData(config).tools);
  assert.equal((await post({ jsonrpc: '2.0', method: 'notifications/initialized' })).status, 202);
  assert.equal((await fetch('http://127.0.0.1:8799/api/mcp.php')).status, 405);
  assert.equal((await post({ jsonrpc: '2.0', id: 1, method: 'ping' }, { Origin: 'https://exemple.invalid' })).status, 403);
  assert.equal((await rpc('inconnu')).error.code, -32601);
  assert.equal((await rpc('tools/call', { name: 'inconnu' })).error.code, -32602);
  assert.equal((await call('get_company_info', {})).structuredContent.siren, '933108607');
  assert.equal((await call('list_services', {})).structuredContent.metiers.length, 6);
  assert.equal((await call('check_service_area', { code_postal: '94000' })).structuredContent.departement.nom, 'Val-de-Marne');
  assert.equal((await call('check_service_area', { code_postal: '69001' })).structuredContent.dans_la_zone, false);
  for (const bad of [{}, { code_postal: 'abc' }, { code_postal: '94000\n' }, { code_postal: 94000 }, { code_postal: '94000', x: '1' }]) assert.equal((await call('check_service_area', bad)).isError, true);
  const link = new URL((await call('prepare_quote_link', { besoin: 'Dépannage', metier: 'Électricité', urgent: true })).structuredContent.url);
  assert.deepEqual(Object.fromEntries(link.searchParams), { besoin: 'Dépannage', metier: 'Électricité', urgence: 'oui' });
  assert.equal((await call('prepare_quote_link', { besoin: 'Travaux', formule: 'Suivi' })).isError, true);
});

test('Logo des données structurées : le fichier existe et il est versionné', () => {
  assert.ok(read('index.html').includes('/assets/logos/groupe-atc-logo-carre.png'));
  fs.accessSync(new URL('../site/assets/logos/groupe-atc-logo-carre.png', import.meta.url));
  assert.match(fs.readFileSync(new URL('../.gitignore', import.meta.url), 'utf8'), /^!site\/assets\/logos\/groupe-atc-logo-carre\.png$/m);
});
