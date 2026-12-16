# Visuels et provenance

| Ressource | Provenance | Usage |
| --- | --- | --- |
| `public/hero-*` | Image générée pour le projet avec OpenAI, export AVIF et WebP | Illustration d’ambiance signalée dans la page. Aucun lien avec un produit effectivement vendu. |
| `public/icon-*.png` | Icônes techniques « PC » créées pour le manifeste | Identifiants temporaires de l’application à remplacer par l’asset autorisé. |
| Icônes d’interface | Lucide via `lucide-react` | Licence ISC selon le paquet. |

Le nom s’affiche en texte en attendant le logo original. La publication des futurs visuels commerciaux nécessite l’autorisation du détenteur des droits.

| Fichier | Dimensions | Rôle |
| --- | --- | --- |
| `hero-480.avif`, `hero-480.webp` | 480 × 360 | Illustration responsive, petits écrans |
| `hero-960.avif`, `hero-960.webp` | 960 × 720 | Illustration responsive, écrans larges |
| `icon-192.png`, `icon-512.png` | 192 × 192 et 512 × 512 | Pictogrammes techniques PWA |

Le catalogue comporte 122 références avec des emplacements graphiques neutres. Aucune des 14 photos originales ni le logo officiel n’a été fourni. Les captures de documentation proviennent de l’application.

## Inventaire des photos manquantes

Les 122 fiches de [l’inventaire par catégorie](CATALOGUE_COMPLET.md) sont sans photo autorisée. Le champ `missingImage` du registre privé permet le suivi individuel. Les pictogrammes Lucide indiquent la famille du produit. Pour chaque photo approuvée, associer son identifiant à des fichiers locaux AVIF ou WebP dans `public/assets/` avec noms versionnés, dimensions et textes alternatifs FR, AR et EN.
