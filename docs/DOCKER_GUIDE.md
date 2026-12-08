# Docker

Installez Docker avec Compose et exécutez `docker compose up -d --build` dans le dépôt. Le port hôte par défaut est 3000. Pour utiliser 3001, définissez `PANDA_PORT=3001` avant la commande. Dans PowerShell, utilisez `$env:PANDA_PORT = '3001'`.

L’image finale utilise Nginx sans privilèges et expose le port interne 8080. Vérifiez `docker compose ps` et la réponse HTTP de `/healthz`. Arrêtez le service avec `docker compose down`.

Dans un réseau d’entreprise dont le proxy intercepte TLS, fournissez le certificat CA approuvé via le secret BuildKit facultatif `npm_ca` déclaré dans une surcharge de Compose. Le certificat est utilisé pour l’installation npm lors du build. Consultez la configuration du proxy Cloud ou de votre organisation pour choisir le fichier de confiance.
