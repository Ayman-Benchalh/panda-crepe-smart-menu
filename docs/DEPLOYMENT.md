# Déploiement sur Cloudflare Pages

Dans le compte Cloudflare du propriétaire, créez un projet Pages connecté au dépôt GitHub. Sélectionnez `main` comme branche de production, Node 24, `npm run build` comme commande de build et `dist` comme dossier de sortie. Le dossier racine est celui du dépôt. Le build embarque `_headers` et `_redirects`.

Après déploiement, ouvrez l’URL HTTPS, vérifiez l’état réel de la carte et les en-têtes de sécurité, puis testez un rechargement hors ligne. Générez le QR seulement après cette validation et accord du propriétaire pour diffuser le menu.
