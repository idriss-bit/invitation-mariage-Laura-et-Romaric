# Activer les vœux et les présences

Vous installez une feuille Google qui reçoit les réponses et les vœux. Comptez environ 5 minutes, sur ordinateur. Elle est gratuite et n'utilise aucun crédit IA.

1. Créez une feuille sur https://sheets.new et nommez-la « Mariage Laura Estelle et Romaric ».
2. Dans la feuille, ouvrez **Extensions**, puis **Apps Script**.
3. Effacez le code affiché, collez tout le contenu du fichier `Code.gs`, puis enregistrez.
4. En haut à droite, cliquez sur **Déployer**, puis **Nouveau déploiement**. À côté de « Sélectionner le type », choisissez **Application Web**.
5. Réglez « Exécuter en tant que » sur **Moi** et « Qui a accès » sur **Tout le monde**. Ne prenez pas l'option qui demande un compte Google.
6. Cliquez sur **Déployer** et autorisez l'accès. Google peut signaler que l'application n'est pas validée : c'est votre propre script. Ouvrez alors les paramètres avancés pour continuer.
7. Copiez l'**URL de l'application Web**. Elle se termine par `/exec`.
8. Envoyez cette adresse à Claude dans le projet. Vous pouvez aussi la coller vous-même dans `index.html`, entre les guillemets de la ligne `const ENREGISTREMENT='';`.

## Au quotidien

- Onglet **Présences** : une ligne par réponse, visible de vous seul. Si un invité corrige sa réponse sur le même téléphone, sa ligne est mise à jour.
- Onglet **Vœux** : tout ce qui s'affiche sur le billet. Écrivez `non` dans la colonne « Afficher » pour cacher un message.
- Gardez la feuille privée. Le billet ne lit que les vœux, jamais les présences ni les numéros.

## Si vous modifiez le script

Passez par **Déployer**, **Gérer les déploiements**, le crayon, puis **Nouvelle version**. L'adresse reste la même.
