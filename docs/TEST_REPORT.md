# Résultats de validation

| Vérification | État | Résultat |
| --- | --- | --- |
| ESLint et TypeScript | PASS | Les deux commandes se terminent avec le code 0. |
| Vitest | PASS | 6 tests couvrent le catalogue, les variantes, les totaux, la fusion du panier, sa restauration et les traductions. |
| Playwright Chromium | PASS | 4 scénarios couvrent la commande synthétique, les prix non vérifiés, les langues, le RTL, 9 largeurs, le mouvement réduit et le rechargement hors ligne de la carte publique. |
| GitHub Actions | PASS | Les scénarios Chromium, Firefox et WebKit ont passé sur GitHub Actions. Les téléchargements Firefox et WebKit restent bloqués dans l’instance Cloud actuelle. [Exécution](https://github.com/Ayman-Benchalh/panda-crepe-smart-menu/actions/runs/48181039092) |
| Build et Docker | PASS | Build Vite, image Compose et réponses HTTP du service, de la route de santé et du visuel AVIF. |
| Audit npm | PASS | 0 vulnérabilité signalée par npm audit. |
| Cloudflare Pages et QR final | NOT RUN | URL publique et accès Cloudflare indisponibles. |

Les [captures](screenshots/) montrent le build public. Le catalogue synthétique et ses prix restent réservés aux tests.
