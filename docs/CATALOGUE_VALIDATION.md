# Validation du catalogue

La transcription provisoire fournie contient 122 lignes dans 15 catégories. Les 116 lignes tarifaires groupées donnent 122 références après séparation des six sodas (+5) et des deux Schweppes (+1). Les références intégrées restent toutes en attente de validation et la démonstration publique les affiche avec un état en attente et sans tarif.

Les deux mentions **Pistache Chocolate Rice Crispy** à **55 et 69 MAD** conservent chacune un identifiant. Les suffixes A et B viennent de la transcription et servent au rapprochement. Ils ne décrivent aucune variante commerciale.

Les données d’origine sont conservées hors de la sortie publique. Voir le [catalogue complet](CATALOGUE_COMPLET.md), le registre local `docs/CATALOGUE_VALIDATION.csv` et le [rapport de couverture](CATALOGUE_COVERAGE_REPORT.md).

Après confirmation par le restaurant, consigner la preuve, le prix en centimes et la disponibilité dans le registre. Reporter ensuite l’approbation et les choix effectivement confirmés dans `src/data/catalog.ts`. Le panier refuse les références dont le statut est en attente ou indisponible.

Pour transmettre une validation partielle, fournir l’identifiant `reference_id` de chaque ligne concernée, son tarif MAD confirmé, sa disponibilité et la référence de la preuve (photo et numéro de page, ou décision datée du restaurant). Pour le conflit Pistache, préciser si les deux mentions décrivent un seul article ou deux. Dans ce second cas, fournir les libellés et tarifs confirmés de chacun.
