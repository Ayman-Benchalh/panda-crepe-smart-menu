# Approbation commerciale hors ligne

Le restaurant décide quelles références sont disponibles et à quel prix. L’outil vérifie la cohérence de la décision et produit une version publiable. Il ne vérifie pas l’autorité du signataire. La personne qui publie doit confirmer cette autorité et conserver les justificatifs dans le dossier privé.

## 1. Préparer le registre

Conserver la transcription originale dans `inputs/CATALOGUE_SOURCE.md` puis exécuter `node scripts/validate-catalogue.mjs template`. Le modèle contient les 122 lignes, les noms dans les trois langues, la catégorie, le prix source en centimes, la provenance et l’indicateur de photo manquante. Il est créé dans `inputs/private-approvals/template.json`. Copier ce fichier sous `inputs/private-approvals/revue.json` pour la revue. La commande protège un modèle existant contre l’écrasement.

## 2. Faire valider la carte

- Laisser `pending` et les champs de décision vides en l’absence de preuve.
- Pour un produit disponible, l’approbateur choisit `verified`, confirme au moins un format tarifé dans `variants` et complète `approvedBy`, `approvedOn` (AAAA-MM-JJ) et `evidence`. Un produit à prix unique peut avoir un seul format standard confirmé.
- Pour un produit indisponible, choisir `unavailable`, documenter la décision et laisser `variants` et `extras` vides.
- Un choix confirmé contient un `id` stable, un `name` avec les clés `fr`, `ar`, `en` et un `cents` entier en centimes MAD. Laisser `extras` vide sans supplément confirmé. Les variantes et suppléments sont des prix explicites, distincts de `provisionalCents`.
- Toute divergence de nom ou de catégorie doit faire l’objet d’un rapprochement de la source et du catalogue avant de régénérer le modèle. Les champs de provenance servent à faire correspondre les décisions à ce catalogue précis.
- Pour les deux mentions Pistache, une activation exige une décision motivée sur les deux lignes, la même explication dans `resolution` et une seule ligne disponible. Si le restaurant confirme deux offres distinctes, reprendre d’abord les libellés distinctifs et les preuves des deux références, puis adapter le contrôle de conflit avant toute activation.

## 3. Contrôler et publier

1. Exécuter `node scripts/validate-catalogue.mjs check inputs/private-approvals/revue.json`. Le rapport détaillé est écrit dans `inputs/private-approvals/report.json`. La commande ne modifie pas l’application.
2. Faire relire le rapport complet par le restaurant. Un registre représente un instantané complet, décisions précédentes incluses.
3. Exécuter `node scripts/validate-catalogue.mjs publish inputs/private-approvals/revue.json` uniquement après accord de publication. Cette étape remplace `src/data/commercial-decisions.json` par les décisions publiques, sans le nom de l’approbateur, les dates, les preuves ni les prix provisoires. Elle n’exécute ni commit, ni push, ni déploiement.
4. Refaire les contrôles de build et de commande avant le déploiement. Préserver les deux lignes du conflit et leurs preuves. Revoir les assertions de démonstration uniquement si le statut commercial a réellement changé.

La transcription, le CSV interne, le modèle rempli et le rapport sont exclus de Git et du build public.
