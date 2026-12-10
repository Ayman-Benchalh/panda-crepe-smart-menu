# QR et NFC

Vérifiez l’URL HTTPS sur un téléphone. Exécutez `npm run qr -- URL_PUBLIQUE menu-qr.png`. La commande exige que l’adresse présente une page Panda Crêpe accessible. Testez le PNG imprimé sous la lumière du lieu.

Écrivez la même URL dans un enregistrement NDEF de type URI avec l’application d’écriture fournie pour le tag. Relisez le tag depuis deux téléphones avant de le poser en magasin.

Le [QR statique](menu-qr.png) encode `https://panda-crepe-smart-menu.vercel.app/`. Le fichier a été décodé par logiciel et l’URL obtenue correspond exactement à la cible. Le contrôle du déploiement est disponible dans GitHub. Le proxy Cloud empêche ici la vérification HTTP directe et aucun tag physique n’a été testé.
