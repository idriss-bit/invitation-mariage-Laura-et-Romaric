# Invitation de mariage de Laura Estelle et Romaric

Billet d'invitation numérique, en bleu, or et blanc, pour le samedi 12 juin 2027. C'est une page web simple : aucun outil à installer, aucune compilation.

## Voir le billet

- Sur votre ordinateur : ouvrez `index.html` dans un navigateur.
- En ligne : déposez ce dossier chez un hébergeur (Netlify, Vercel, GitHub Pages). La page d'accueil est `index.html`.

## Une invitation par invité

Ajoutez le nom de l'invité à la fin du lien, avec des tirets : `https://idriss-bit.github.io/invitation-mariage-Laura-et-Romaric/#Famille-KODIE`. Son nom s'affiche sur la couverture.

## Modifier le billet

Tout se trouve dans `index.html`.

| À modifier | Où |
| --- | --- |
| Familles, lieux, heures, dress code | Le texte de la page |
| Programme du jour | `PROGRAMME` |
| Moyens d'envoyer l'argent (Interac, Mobile Money) | `PAIEMENT` |
| Adresse de la feuille Google des vœux et présences | `ENREGISTREMENT` |
| Lien utilisé par les cartes cadeaux | `BILLET` (vide : l'adresse de la page) |
| Image montrée avec le lien (WhatsApp, Facebook) | `img/apercu.jpg` et les balises `og:` en haut de la page |
| Musique | Le fichier du dossier `son/` |

## Vœux et présences

Tant que `ENREGISTREMENT` est vide, un vœu ne se voit que sur l'appareil de l'invité. Pour les partager avec tout le monde, suivez [google/installer-les-voeux.md](google/installer-les-voeux.md). Les confirmations et les cartes cadeaux partent par WhatsApp dans tous les cas. Aucun paiement n'est prélevé sur la page.

## Contenu

- `index.html` : le billet
- `img/` : les images
- `son/` : la musique
- `google/` : le script de la feuille Google et son guide
- `docs/prompt-billet-mariage.md` : la description complète du projet, tableau de bord compris

Carte de l'itinéraire : © OpenStreetMap, Overture Maps.

Réalisé par M. Raymond Kodie.
