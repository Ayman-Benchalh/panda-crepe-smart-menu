# Résultats de validation

| Contrôle | Résultat |
| --- | --- |
| `npm ci`, lint, TypeScript | PASS |
| Vitest | 19/19 dans le workspace, dont deux rapprochements avec les fichiers privés. Sur un checkout public, ces deux tests exigent le registre et la transcription du propriétaire. |
| Playwright Chromium | 7/7 en local. Détail, variantes, suppléments, recherche FR/AR, catégories, RTL, rechargement hors ligne, récapitulatif, note, confirmation de vidage, retour du focus, stockage refusé et panier falsifié. |
| Build Vite | PASS, fichiers et SW versionné dans `dist/`. |
| Docker Compose | Build et démarrage réussis sur le port 3015. Nginx sain, `/healthz` et `/` HTTP 200. Surcharge locale BuildKit pour le certificat du proxy Cloud. |

Les commandes et les prix validés utilisés pour tester le panier sont des fixtures. Tous les articles de la démonstration sont en attente. Les tests de rapprochement ont vérifié les 122 lignes de la transcription, le CSV en centimes et les traductions.

V4. `npm audit` ne signale aucune vulnérabilité. Docker répond avec HTTP 200 sur l’accueil, le repli SPA, le manifeste, le SW et l’AVIF. Après redémarrage, le service repasse à l’état sain. Le contrôle du registre a confirmé zéro décision commerciale. Les tests synthétiques refusent notamment un prix fractionnaire, une ligne dupliquée, une preuve manquante et un conflit Pistache sans décision cohérente.

Nouvelle vérification Cloud. Chromium valide aussi les compteurs de catégories pendant la recherche (7 tests réussis). Vitest réussit 17 tests et ignore les 2 tests qui exigent les sources privées. Docker valide l’accueil, le repli SPA, les ressources PWA, le bundle JavaScript et le redémarrage après correction des permissions de lecture dans l’image Nginx. Le build Cloud utilise une copie temporaire du Dockerfile qui installe les dépendances hors ligne depuis le cache npm vérifié par le fichier de verrouillage, car le proxy refuse la chaîne TLS dans le conteneur.
