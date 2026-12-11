# Mesures de performance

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
