# Mesures de performance

## Docker local V6 · 16 décembre 2026

Lighthouse 13.8.0, profil mobile simulé, Chromium Playwright, page française avec 122 références sur http://localhost:3000/. Une mesure par version.

| Mesure | Avant optimisation des fiches | Fiches optimisées |
| --- | ---: | ---: |
| Performance | 84 | 97 |
| Accessibilité | 100 | 100 |
| FCP | 0,75 s | 0,76 s |
| LCP | 1,43 s | 1,43 s |
| CLS | 0 | 0 |
| Temps de blocage total | 664 ms | 185 ms |

Après correction CSS du chevron RTL, le dernier contrôle donne 99 en performance, 100 en accessibilité, FCP 0,75 s, LCP 1,43 s, CLS 0 et blocage total 117 ms.

Le premier passage signalait un processeur lent. La charge de la machine peut expliquer une partie de l’écart. Le build final diffère le rendu hors écran, réutilise les fiches inchangées et évite la normalisation sans requête. JS principal 262,22 kB (83,63 kB gzip), module d’inclinaison 0,50 kB à la demande. Illustration AVIF 18 216 ou 63 632 octets, WebP 38 216 ou 125 384 octets. Ces mesures locales ne prédisent pas les temps sur le réseau du restaurant.

## Historique

Lighthouse 13.7.0, profil mobile simulé, build de démonstration servi localement avec les 122 références.

| Mesure | Résultat |
| --- | ---: |
| Performance | 100/100 |
| Accessibilité | 100/100 |
| Bonnes pratiques | 100/100 |
| SEO | 100/100 |
| LCP | 1,4 s |
| CLS | 0 |
| Temps de blocage total | 40 ms |
| INP terrain | Non mesuré |

Le bundle principal fait environ 82 kB gzip. Le visuel d’accueil utilise l’AVIF avec repli WebP. Les références provisoires utilisent un emplacement neutre. Un contrôle Chromium a vérifié l’absence de débordement sur 320, 360, 390, 430, 768, 1024 et 1440 px en FR, AR et EN. Les captures en français sur ordinateur et en arabe sur mobile ont été relues.

Revue V4 en Chromium. Accueil ordinateur, catégories et catalogue mobile, fiche produit, panier avec fixture et récapitulatif plein écran ont été capturés et relus. Les 21 combinaisons de largeur et langue demandées sont passées sans débordement.

Contrôle Cloud du build avec les compteurs de catégories. Lighthouse 13.7.0 mobile donne 100/100 en performance, 100/100 en accessibilité, un LCP de 1,44 s et un CLS de 0. Les 21 combinaisons de largeur et langue passent à nouveau dans Chromium.
