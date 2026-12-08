# Installation locale

Utilisez Node.js 24 avec npm sur Linux, macOS ou Windows. Ces commandes s’exécutent dans le dossier du dépôt.

```sh
npm ci --no-audit --no-fund
npm run dev
```

Vite sert l’application sur le port 3000. Pour tester la version de production et le service worker, exécutez `npm run build`, puis `npm run preview`. Pour choisir un port de développement différent, ajoutez `-- --port 3001` à la commande `npm run dev`.
