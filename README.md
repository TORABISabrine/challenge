# TaskFlow — Debug Challenge

Projet volontairement défectueux pour s'entraîner au diagnostic avant un déploiement Vercel.

## Lancer localement
1. Ouvrir ce dossier dans VS Code.
2. Ouvrir un terminal dans ce dossier.
3. Exécuter `npm install`.
4. Exécuter `npm run dev`.

## Mission
Le site est censé permettre de consulter, ajouter, terminer et supprimer des tâches.

Le projet contient volontairement plusieurs problèmes. Ne modifiez pas le code avant d'avoir observé les messages d'erreur. Notez :
- le message exact du terminal ;
- le fichier et la ligne concernés ;
- si le problème apparaît pendant l'installation, le build ou dans le navigateur ;
- ce que vous avez vérifié pour identifier la cause.

## Déploiement
Après correction, pousser le projet sur GitHub puis l'importer dans Vercel.
Framework : Vite.
Build command : `npm run build`.
Output directory : `dist`.

## Indice général
Il y a des problèmes de dépendance, de configuration d'environnement et de communication navigateur/API. Le but est de les découvrir, pas de deviner.
