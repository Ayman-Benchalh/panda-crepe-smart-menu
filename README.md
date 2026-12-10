# Panda Crêpe Smart Menu

![Aperçu de la carte Panda Crêpe sur ordinateur](docs/screenshots/desktop-fr.webp)

Une carte mobile trilingue pour préparer une commande et la présenter en magasin. Les écrans de recherche, de personnalisation, de panier et de récapitulatif sont testés avec des données synthétiques. La démonstration publique présente 122 références provisoires dans 15 catégories. Leurs tarifs restent internes et le panier accepte uniquement les produits validés. Le récapitulatif est à présenter au personnel.

[Voir la capture mobile en arabe](docs/screenshots/mobile-ar.webp) · [Conditions de mise en service](docs/CLIENT_HANDOVER.md)

## Démarrage

Node.js 24 et npm sont requis. Lancez les commandes depuis le dossier du dépôt.

```sh
npm ci --no-audit --no-fund
npm run dev
```

Vite écoute sur le port 3000. Avec Docker et Compose, exécutez `docker compose up -d --build`. [Guide Docker](docs/DOCKER_GUIDE.md)

| Commande | Usage |
| --- | --- |
| `npm run lint` | Analyse statique |
| `npm run typecheck` | Vérification TypeScript |
| `npm test` | Tests unitaires Vitest |
| `npm run build` | Build de production et précache PWA |
| `npm run preview` | Vérification du build |
| `npm run test:e2e` | Parcours navigateur après le build |
| `npm run qr -- URL_PUBLIQUE` | QR après vérification de l’adresse HTTPS |

## Architecture

React, TypeScript et Vite servent une application statique. Le panier et la langue restent dans le navigateur. Le manifeste et le service worker permettent la consultation hors ligne après une première visite.

```mermaid
flowchart LR
  catalogue[Catalogue FR · AR · EN] --> react[Interface React]
  react --> panier[Panier local]
  panier --> recap[Récapitulatif au comptoir]
  build[Build Vite] --> cache[Cache PWA versionné]
```

- `src/` contient l’interface, les traductions, le catalogue et les règles du panier.
- `public/` contient le manifeste, les ressources, le service worker et la configuration Pages.
- `tests/` contient le catalogue synthétique et les scénarios Vitest et Playwright.
- `docs/` contient les guides, les captures et les résultats.

## Exploitation

Le projet Vercel utilise le preset Vite, Node.js 24, `npm run build` et le répertoire `dist`. [Rapport de livraison](docs/FINAL_RELEASE_REPORT.md)

Le document source et le registre détaillé des tarifs restent dans le workspace privé.

[Modifier le catalogue](docs/MAINTENANCE_GUIDE.md) · [Déployer sur Cloudflare Pages](docs/DEPLOYMENT.md) · [Préparer QR et NFC](docs/QR_NFC_GUIDE.md) · [Sécurité et vie privée](docs/SECURITY.md)

[Résultats des tests](docs/TEST_REPORT.md) · [Mesures Lighthouse](docs/PERFORMANCE_REPORT.md) · [Limites](docs/KNOWN_LIMITATIONS.md) · [Bilan de livraison](docs/FINAL_DELIVERY_REPORT.md)

Version du paquet 1.0.0. Le nom et les futurs visuels commerciaux relèvent de leurs ayants droit. Les ressources présentes et leurs usages sont décrits dans le [registre des visuels](docs/ASSET_LICENSES.md). Le dépôt est destiné au propriétaire du projet. Aucune licence de redistribution générale du code n’a été fournie.

## Approbation commerciale

Le restaurant peut vérifier les références hors ligne à partir du modèle JSON privé. La transcription et les preuves restent hors Git et hors du build. [Guide d’approbation](docs/COMMERCIAL_APPROVAL_GUIDE.md) · [QR et NFC](docs/QR_NFC_GUIDE.md)
