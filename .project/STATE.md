# Checkpoint

Phase actuelle. Socle livré sur main et CI distante vérifiée. Données commerciales en attente.

Terminé. Architecture, contenus FR/AR/EN, PWA, parcours de commande avec fixtures, registre de visuels, build, Docker, documentation et captures.

Dernier checkpoint. Lint et typecheck OK. Vitest 6/6, Chromium 4/4. Build et Docker validés. Lighthouse mobile 99/100 en performance sur le catalogue vide. Voir docs/TEST_REPORT.md et docs/PERFORMANCE_REPORT.md.

Fichiers importants. src/data/catalog.ts, src/App.tsx, tests/menu.spec.ts et docs/CLIENT_HANDOVER.md.

Prochaine action. Obtenir le catalogue, le logo et les ressources autorisées, puis revalider la carte et réaliser le déploiement et le QR.

Blocages. Voir BLOCKERS.md. Firefox et WebKit exigent l’accès aux CDN Playwright.

Intégration provisoire. 122/122 lignes de la transcription reçue dans 15 groupes. Écart de six avec le brief. Toutes en attente, dont les deux prix Pistache conservés séparément. Lint, TypeScript, Vitest 9/9, Playwright Chromium 5/5 et build passent. Voir docs/FINAL_RELEASE_REPORT.md. Version publique en attente de validation commerciale.

Livraison V3. Les 122 références sont consultables dans la démonstration et restent toutes en attente. Tarifs et source conservés dans le workspace privé. Lint, types, 10 tests Vitest, 6 scénarios Chromium, build, Docker et revue visuelle passent. Lighthouse mobile local 100/100. Voir docs/FINAL_RELEASE_REPORT.md.

V4. Workflow privé d’approbation, QR décodé, récapitulatif plein écran, repli visuel et priorité aux contrôles locaux. Registre actuel 122 lignes en attente. Consulter docs/COMMERCIAL_APPROVAL_GUIDE.md.

Vérification Cloud. Les filtres affichent le nombre de résultats par catégorie dans la langue active. Lint, TypeScript, build, Vitest (17 réussis, 2 ignorés faute de sources privées) et Chromium (7 réussis) passent. Les 122 références restent en attente.

V6 · 16 décembre 2026. Démonstration locale sur http://localhost:3000, Compose menu sain, aucune publication. Navigation et recherche FR/AR/EN, panier, récapitulatif, cache et Nginx revus. Lint, types, build OK. Vitest 19 réussis, 2 ignorés (source et CSV absents). Playwright 27/27 sur les trois moteurs. Lighthouse mobile 99 en performance, 100 en accessibilité. Les 122 références restent en attente. Voir docs/FINAL_RELEASE_REPORT.md pour les commandes, les limites et la prochaine étape après accord.

Suite V6. Précache Windows intégré séparément (a9c9d81). Lint, types, build et Docker validés. Vitest 20 réussis, 2 ignorés. Les trois nouveaux tests Playwright de transition entre deux versions passent sur Chromium, Firefox et WebKit avec le build Docker. Les huit modifications antérieures restantes sont conservées hors commit.
