# TSeNAKO · Campagne épiceries

**Votre épicerie, bien en main.** La campagne s’adresse aux propriétaires d’épiceries et de petits commerces alimentaires à Madagascar. Le téléphone reprend les codes de l’application dans une mise en scène publicitaire. Le vert et l’orange structurent l’affiche. Le bleu de l’app et le bleu nuit du graphique distinguent les aperçus d’interface.

## Analyse du projet

| Écran | Parcours et fonctions | Éléments repris |
| --- | --- | --- |
| Accueil | Consulter le nombre de produits, la valeur du stock, la marge moyenne, les commandes et le chiffre d’affaires mensuel. | Carte de graphique bleu nuit et accent turquoise. |
| Produits | Rechercher ou ajouter un article, consulter sa photo, son prix, son stock et ses ventes, puis modifier sa fiche. | Cartes photo, indicateurs de stock, recherche et onglet Produits. |
| Commandes | Ajouter les articles, ajuster les quantités, valider, consulter l’historique, imprimer une facture ou la télécharger et la partager en PNG. | Aperçu de facture avec total en ariary. |
| Menu et paramètres | Choisir la devise, le thème et la langue, puis régler les coordonnées et le logo affichés sur la facture. | Indicateur de langue et navigation du téléphone. |

L’interface utilise Ionic avec un bleu primaire proche de #3880ff, des surfaces claires ou sombres et des cartes arrondies. Le nom TSeNAKO et l’icône proviennent du projet.

## Sources et exports

- Ouvrir affiche.html pour voir la composition sociale. Ajouter ?format=a4 à l’adresse pour l’aperçu portrait A4.
- Modifier les textes et la composition dans affiche.html et affiche.css. Les polices, icônes et images sont locales, dans le dossier assets/.
- Le contenu du téléphone se règle dans catalogue.js. La page catalogue.html montre les 25 produits de démonstration, avec leurs catégories, formats, stocks, prix fictifs en ariary et un exemple de promotion fictive.
- Le dossier exports/ contient le PNG social, le PNG A4 à haute résolution et le PDF A4. Le PDF est au format fini 210 × 297 mm, sans fond perdu. Le texte reste sélectionnable.
- Les visuels produits sont des illustrations photoréalistes générées pour la campagne. L’écran est une reconstitution publicitaire d’après l’application. Les produits, prix, stocks, promotions et chiffres affichés ne sont pas des offres commerciales.

## Affiche restaurants

Ouvrir `affiche-restaurants.html` pour la version réseaux sociaux ou ajouter `?format=a4` pour l’aperçu A4. La commande de démonstration présente une pizza Margherita, un cheeseburger, du poulet rôti avec du riz et des samoussas. Les prix sont illustratifs. Les visuels sont dans `assets/restaurant/`.

## Affiche boutiques de vêtements

Ouvrir `affiche-boutique.html` pour l’affiche interactive ou ajouter `?format=a4` pour l’aperçu A4. Le PNG social dans `exports/` est une composition statique de 1080 × 1350 px. La commande de démonstration présente un t-shirt, un jean, une robe et une chemise. Les prix sont illustratifs.
