# Résultats de validation

| Contrôle | Résultat |
| --- | --- |
| `npm ci`, lint, TypeScript | PASS |
| Vitest | 10/10 dans le workspace, dont deux rapprochements avec les fichiers privés. Sur un checkout public, ces deux tests exigent le registre et la transcription du propriétaire. |
| Playwright Chromium | 6/6 en local. Détail, variantes, suppléments, recherche FR/AR, catégories, RTL, rechargement hors ligne, récapitulatif, note et confirmation de vidage. |
| Build Vite | PASS, fichiers et SW versionné dans `dist/`. |
| Docker Compose | Build et démarrage réussis sur le port 3015. Nginx sain, `/healthz` et `/` HTTP 200. Surcharge locale BuildKit pour le certificat du proxy Cloud. |

Les commandes et les prix validés utilisés pour tester le panier sont des fixtures. Tous les articles de la démonstration sont en attente. Les tests de rapprochement ont vérifié les 122 lignes de la transcription, le CSV en centimes et les traductions.
