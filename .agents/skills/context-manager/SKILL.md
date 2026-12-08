---
name: context-manager
description: Reprendre une interruption.
---

## Trigger
Reprendre une interruption.

## Inputs
.project/STATE.md et git status.

## Workflow
Lire le checkpoint et inspecter seulement les fichiers impliqués.

## Output
Checkpoint actualisé.

## Quality gates
Le prochain changement et les preuves sont identifiés.

## Completion criteria
Consigner le résultat et les éventuels blocages dans .project/STATE.md.
