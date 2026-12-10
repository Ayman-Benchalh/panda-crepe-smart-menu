# Livraison technique Panda Crêpe

**TECHNICAL RELEASE READY — démonstration consultable.** Le catalogue présente 122 références dans 15 catégories, en français, arabe et anglais. L’interface indique que la carte est provisoire. Les tarifs non validés sont conservés dans le registre CSV privé. Voir [inventaire](CATALOGUE_COMPLET.md), [couverture](CATALOGUE_COVERAGE_REPORT.md) et [tests](TEST_REPORT.md).

**COMMERCIAL MENU APPROVED — en attente.** 122 références en attente, 0 vérifiée, 0 commandable. Les 14 photos originales, le logo autorisé et les confirmations du restaurant manquent. Les deux lignes Pistache à 55 et 69 MAD attendent une clarification et restent séparées dans le registre.

Le panier est local. Le récapitulatif affiche « À présenter au serveur — commande non envoyée. » La note facultative est limitée à 160 caractères. Le chargement hors ligne indique que les tarifs et disponibilités doivent être confirmés auprès du personnel.

## GitHub et Vercel

Le dépôt cible est `Ayman-Benchalh/panda-crepe-smart-menu`, branche `main`. Le code et le catalogue de démonstration sont publiables. Le Word source, les pièces jointes et le registre tarifaire restent hors du dépôt public.

Configuration Vercel prévue pour la branche `main`. Preset Vite, Node.js 24, commande `npm run build`, sortie `dist`. Le fichier `vercel.json` porte les en-têtes de sécurité et de cache. Les statuts Vercel sont consultables depuis le commit sur GitHub. Les requêtes directes au domaine Vercel ont été refusées par le proxy Cloud, HTTP 403 au tunnel.

## Livrables V4

Le [workflow d’approbation hors ligne](COMMERCIAL_APPROVAL_GUIDE.md) génère un modèle de revue, valide un registre complet et prépare une version publique uniquement sur demande explicite. Le registre courant garde 122 lignes en attente et le fichier de décisions publiques est vide. Le [QR](menu-qr.png) a été décodé numériquement. La programmation NFC physique sera effectuée sur site.
