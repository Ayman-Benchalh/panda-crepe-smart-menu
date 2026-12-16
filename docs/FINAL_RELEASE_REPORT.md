# Livraison technique Panda Crêpe

**TECHNICAL RELEASE READY — démonstration consultable.** Le catalogue présente 122 références dans 15 catégories, en français, arabe et anglais. L’interface indique que la carte est provisoire. Les tarifs non validés sont conservés dans le registre CSV privé. Voir [inventaire](CATALOGUE_COMPLET.md), [couverture](CATALOGUE_COVERAGE_REPORT.md) et [tests](TEST_REPORT.md).

**COMMERCIAL MENU APPROVED — en attente.** 122 références en attente, 0 vérifiée, 0 commandable. Les 14 photos originales, le logo autorisé et les confirmations du restaurant manquent. Les deux lignes Pistache à 55 et 69 MAD attendent une clarification et restent séparées dans le registre.

Le panier est local. Le récapitulatif affiche « À présenter au serveur — commande non envoyée. » La note facultative est limitée à 160 caractères. Le chargement hors ligne indique que les tarifs et disponibilités doivent être confirmés auprès du personnel.

## V6 · Livraison locale du 16 décembre 2026

- Accueil et fiches compactes, sélecteur des 15 catégories, recherche par mots et par catégorie, réinitialisation des filtres et récapitulatif avec retour au panier.
- Les prix sont recalculés depuis le catalogue courant. Hors ligne ou pendant une mise à jour en attente, l’ajout et la présentation sont bloqués. La consultation hors ligne nécessite une première installation en ligne.
- Aucun conteneur Compose au départ. Le service `menu` a été construit localement sur [localhost:3000](http://localhost:3000). Nginx non privilégié, gzip, cache des fichiers versionnés, manifeste, navigation SPA et refus des chemins privés contrôlés. Les tarifs de test restent sur le serveur de fixtures.
- Aucune source privée locale (transcription, CSV ou approbations). Les deux contrôles de rapprochement dépendent de ces fichiers. Les 122 identifiants et le fichier vide des décisions publiques restent inchangés. [Inventaire des photos](ASSET_LICENSES.md).
- Le correctif Windows du précache est intégré séparément dans `a9c9d81`. Un test reproduit les chemins imbriqués dans un dossier avec espaces et accents. La simulation de deux versions du menu vérifie le remplacement du cache, la conservation de la langue arabe et des caches tiers, puis la consultation hors ligne de la seconde version. Les huit autres modifications locales antérieures restent hors commit.

### Résultats V6

Lint, TypeScript, build et audit npm (0 vulnérabilité signalée) réussis. Vitest 20 réussis et 2 ignorés faute de pièces privées. Playwright 27/27 sur le parcours complet, puis 6/6 contrôles ciblés après correction du chevron RTL. Les trois scénarios supplémentaires de mise à jour PWA passent dans Chromium, Firefox et WebKit. Pages de production sur Docker, personnalisations et récapitulatif avec données synthétiques sur Vite. Contrôles FR, AR en RTL et EN à 320, 360, 390, 430, 768 et 1366 px, navigation hors ligne et captures relues. [Lighthouse mobile](PERFORMANCE_REPORT.md) donne 99 en performance et 100 en accessibilité, LCP 1,43 s, CLS 0.

### Vérification locale PowerShell 7

```powershell
npm run lint && npm run typecheck && npm test && npm run build
docker compose config
docker compose up -d --build --wait
docker compose ps
curl.exe -fsS http://localhost:3000/healthz
$env:PANDA_DOCKER = '1'
npm run test:e2e
Remove-Item Env:PANDA_DOCKER
```

### Publication après accord explicite uniquement

Vérifier le SHA local et les fichiers du commit. Le push sur main peut déclencher Vercel. Aucune publication distante effectuée pour V6.

```powershell
git status --short
git show --stat HEAD
git fetch origin main
git log --oneline origin/main..HEAD
git push origin HEAD:main
```

## GitHub et Vercel

Le dépôt cible est `Ayman-Benchalh/panda-crepe-smart-menu`, branche `main`. Le code et le catalogue de démonstration sont publiables. Le Word source, les pièces jointes et le registre tarifaire restent hors du dépôt public.

Configuration Vercel prévue pour la branche `main`. Preset Vite, Node.js 24, commande `npm run build`, sortie `dist`. Le fichier `vercel.json` porte les en-têtes de sécurité et de cache. Les statuts Vercel sont consultables depuis le commit sur GitHub. Les requêtes directes au domaine Vercel ont été refusées par le proxy Cloud, HTTP 403 au tunnel.

## Livrables V4

Le [workflow d’approbation hors ligne](COMMERCIAL_APPROVAL_GUIDE.md) génère un modèle de revue, valide un registre complet et prépare une version publique uniquement sur demande explicite. Le registre courant garde 122 lignes en attente et le fichier de décisions publiques est vide. Le [QR](menu-qr.png) a été décodé numériquement. La programmation NFC physique sera effectuée sur site.
