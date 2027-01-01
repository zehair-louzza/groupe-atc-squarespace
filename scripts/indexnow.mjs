/* Prévient Bing, Yandex et les autres moteurs IndexNow des pages dont le texte vient de changer.
 * Usage : node scripts/indexnow.mjs <fichier listant les fichiers modifiés> [--dry-run]
 * La clé est publique (servie à la racine du site) : ce n'est pas un secret.
 */
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export function payload(config, changed, allPages) {
  const base = `https://${config.domain}`, key = config.indexNowKey;
  const url = f => f === 'index.md' ? `${base}/` : `${base}/${f.replace(/\.md$/, '.html')}`;
  // Première publication de la clé : toutes les pages sont signalées une fois.
  const files = changed.includes(`${key}.txt`) ? allPages : changed.filter(f => /^[a-z0-9-]+\.md$/.test(f));
  return { host: config.domain, key, keyLocation: `${base}/${key}.txt`, urlList: [...new Set(files.map(url))] };
}

async function online(u, expected) {
  for (let i = 0; i < 18; i++) {
    const text = await fetch(`${u}?v=${Date.now()}`, { signal: AbortSignal.timeout(10000) }).then(r => r.ok ? r.text() : null).catch(() => null);
    if (text === expected) return true;
    await new Promise(r => setTimeout(r, 10000));
  }
  return false;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const config = JSON.parse(fs.readFileSync('data/site.json', 'utf8'));
  const changed = fs.readFileSync(process.argv[2], 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
  const body = payload(config, changed, fs.readdirSync('site').filter(f => f.endsWith('.md')));
  if (!config.publicationApproved || !body.urlList.length) { console.log('IndexNow : aucune page à signaler.'); process.exit(0); }
  console.log(body.urlList.join('\n'));
  if (process.argv.includes('--dry-run')) process.exit(0);
  // Attendre que Hostinger serve la nouvelle version, sinon les moteurs liraient l'ancienne.
  const probe = changed.find(f => f.endsWith('.md') && fs.existsSync(`site/${f}`)) || `${config.indexNowKey}.txt`;
  if (!await online(`https://${config.domain}/${probe}`, fs.readFileSync(`site/${probe}`, 'utf8'))) console.warn('Nouvelle version non confirmée en ligne après 3 minutes : envoi quand même.');
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
  console.log(`IndexNow : réponse ${r.status} pour ${body.urlList.length} page(s).`);
  if (!r.ok) process.exit(1);
}
