---
name: security-auditor
description: Auditer la PWA.
---

## Trigger
Auditer la PWA.

## Inputs
Lockfile, en-têtes et stockage.

## Workflow
Vérifier dépendances, entrées et absence de secrets, puis documenter les limites.

## Output
Rapport d’audit.

## Quality gates
Les résultats sont associés au build contrôlé.

## Completion criteria
Consigner le résultat et les éventuels blocages dans .project/STATE.md.
