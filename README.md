# GROUPE ATC : site anelecgroupe.com

Site statique de GROUPE ATC (anciennement ANELEC), **en ligne et indexable** sur [anelecgroupe.com](https://anelecgroupe.com), hébergé chez Hostinger.

## Publier

Tout envoi sur `main` publie le site. Le workflow « Publication Hostinger » lance les tests, construit `site/`, le copie sur la branche `hostinger-deploy`, puis Hostinger la met en ligne. Ne modifiez pas `hostinger-deploy` à la main.

Pour préparer sans publier, travaillez sur une autre branche.

## Commandes

```bash
npm install
npm test          # construit le site puis lance les tests
npm run preview   # aperçu local sur le port 3000
```

Les fichiers générés (`site/*.html`, `site/*.md`, `sitemap.xml`, `.htaccess`…) sont versionnés : enregistrez-les avec vos modifications, ainsi que `data/lastmod.json`.

## Où modifier quoi

| Fichier | Contenu |
|---|---|
| `data/site.json` | Coordonnées, engagements, formules de maintenance, indexation (`publicationApproved`) |
| `data/legal.json` | Identité légale, hébergeur, médiateur de la consommation |
| `data/services.json` | Les six métiers et leurs prestations |
| `data/lastmod.json` | Date réelle de modification de chaque page, tenue par le build |
| `src/trades-content.mjs` | Textes des pages métiers et questions fréquentes |
| `src/templates.mjs` | Gabarits des pages |
| `src/seo.mjs` | Données structurées, `robots.txt`, `sitemap.xml`, `llms.txt` |
| `src/agents.mjs` | Versions Markdown, serveur MCP et WebMCP |
| `site/api/demande.php` | Envoi du formulaire de contact |

## Référencement

- `publicationApproved: true` : pages en `index,follow`. À `false`, tout le site repasse en `noindex`.
- Seuls `404.html` et `api/` restent en `noindex`.
- Le sitemap ne change la date d’une page que si son texte change.
- Après publication, `scripts/indexnow.mjs` signale les pages modifiées à Bing, Yandex et aux autres moteurs IndexNow. La clé `site/<clé>.txt` est publique par principe.
- À conserver : `site/BingSiteAuth.xml` et l’enregistrement DNS `google-site-verification`.

## Règles de contenu

- Aucun tarif, avis, certification ni référence de chantier inventés.
- Les photos sont des visuels d’illustration, signalés comme tels.
- **Ce dépôt est public** : aucun mot de passe ni donnée client. Le mot de passe d’envoi du formulaire reste sur Hostinger, hors du dossier public.

## Documentation

- [Formulaire](docs/formulaire-envoi.md)
- [Agents IA](docs/agents-ia.md)
- [Carrousels photo](docs/carrousels-photos.md)
- [Historique Squarespace](docs/historique-squarespace.md)
