# Accès des agents IA

Tout est généré par `npm run build` (`src/agents.mjs`, `src/seo.mjs`) à partir de `data/*.json`, sauf `site/api/mcp.php`.

| Élément | Adresse |
| --- | --- |
| Pages en Markdown | `/index.md`, `/metiers.md`… ou en-tête `Accept: text/markdown` sur l’adresse habituelle |
| En-tête `Link` (RFC 8288) | sur chaque page : `llms.txt` et version Markdown |
| Serveur MCP, lecture seule | `/mcp` (`site/api/mcp.php`, données dans `site/api/mcp-data.json`) |
| Carte MCP (SEP-1649) | `/.well-known/mcp/server-card.json` |
| Outils WebMCP | `site/webmcp.js`, mêmes outils, exécutés par `/mcp` |
| Content-Signal | `robots.txt` : `search=yes, ai-input=yes` |

- Aucun outil n’envoie de demande : `prepare_quote_link` prépare un lien, la personne envoie elle-même le formulaire.
- `ai-train` n’est pas déclaré (ni accordé ni refusé) : décision de l’entreprise, à fixer dans `CONTENT_SIGNAL` (`src/seo.mjs`).
- WebMCP et la carte MCP sont des propositions encore en évolution ; l’emplacement de la carte pourra changer.
- Après publication : vider le cache CDN Hostinger (robots.txt, sitemap, pages), puis contrôler :

```sh
curl -sI https://anelecgroupe.com/ | grep -i '^link'
curl -sI -H 'Accept: text/markdown' https://anelecgroupe.com/ | grep -i '^content-type'
curl -s https://anelecgroupe.com/ | head -c 15   # doit rester du HTML
```
