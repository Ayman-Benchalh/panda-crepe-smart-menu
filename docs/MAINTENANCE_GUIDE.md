# Maintenance

Pour ajouter un produit ou adapter un prix, éditez `src/data/catalog.ts` après rapprochement avec les sources datées. Conservez les identifiants stables. Saisissez chaque prix en centimes et ajoutez les entrées FR, AR et EN. Une modification de catégorie requiert un identifiant référencé par les produits. Consignez les écarts dans [le suivi du catalogue](CATALOGUE_VALIDATION.md).

Placez les images autorisées dans `public/`, renseignez les dimensions, les variantes de taille et les textes alternatifs traduits. Les chaînes d’interface vivent dans `src/i18n.ts` et les couleurs dans `src/styles.css`. Exécutez la suite de tests avant de créer une nouvelle version.
