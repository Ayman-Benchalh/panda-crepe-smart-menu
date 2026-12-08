---
name: docker-deployment
description: Tester un hébergement.
---

## Trigger
Tester un hébergement.

## Inputs
Dockerfile, compose et configuration Pages.

## Workflow
Construire, servir, vérifier les en-têtes et appeler le healthcheck.

## Output
Résultat Docker ou Pages.

## Quality gates
Une requête fonctionnelle confirme la disponibilité.

## Completion criteria
Consigner le résultat et les éventuels blocages dans .project/STATE.md.
