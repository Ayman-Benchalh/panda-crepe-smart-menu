---
name: github-release
description: Préparer la livraison GitHub.
---

## Trigger
Préparer la livraison GitHub.

## Inputs
Remote attendu, état Git et résultats QA.

## Workflow
Vérifier les droits des fichiers, le diff et le SHA après push autorisé.

## Output
Commit, branche et résultat distant.

## Quality gates
SHA distant confirmé et tag réservé aux critères satisfaits.

## Completion criteria
Consigner le résultat et les éventuels blocages dans .project/STATE.md.
