=== Fab Woo Cartes ===
Contributors: fab
Tags: woocommerce, gutenberg, block, products, cards
Requires at least: 6.0
Tested up to: 6.4
Requires PHP: 7.4
Stable tag: 1.0.0
WC requires at least: 7.0
WC tested up to: 8.5
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

Bloc Gutenberg avancé pour afficher des produits WooCommerce sous forme de cartes personnalisables.

== Description ==

Fab Woo Cartes est un plugin WordPress qui ajoute un bloc Gutenberg puissant et personnalisable pour afficher vos produits WooCommerce.

= Fonctionnalités =

* **Affichage personnalisable** : Configurez les dimensions, couleurs, et styles des cartes produits
* **Filtres avancés** : Affichez les produits par catégorie, en promotion, populaires ou récents
* **Badge promo** : Affichez automatiquement les pourcentages de réduction
* **Animations** : Effets au survol (zoom, lever, inclinaison, lueur)
* **Ajout au panier AJAX** : Sans rechargement de page
* **Responsive** : S'adapte à tous les écrans
* **Compatible HPOS** : Support du High Performance Order Storage de WooCommerce

= Configuration =

Chaque section de la carte est personnalisable :
* **Conteneur** : Dimensions, couleurs, espacement, tri
* **Carte** : Taille, bordures, ombres, animations, badges
* **Image** : Hauteur, rayon, slider optionnel
* **Titre** : Typographie, couleurs, alignement
* **Description** : Limite de mots, style
* **Prix** : Affichage des promos, style du prix barré
* **Bouton** : Textes, couleurs, styles différenciés

== Installation ==

1. Téléchargez le plugin
2. Uploadez le dossier `fab-woo-cartes` dans `/wp-content/plugins/`
3. Activez le plugin dans le menu 'Extensions'
4. Assurez-vous que WooCommerce est installé et activé
5. Ajoutez le bloc "Fab Woo - Cartes Produits" dans vos pages

= Développement =

Pour les développeurs :

```bash
# Installation des dépendances
npm install

# Mode développement (watch)
npm start

# Build production
npm run build
```

== Frequently Asked Questions ==

= Le bloc nécessite-t-il WooCommerce ? =

Oui, WooCommerce doit être installé et activé pour que le bloc fonctionne.

= Puis-je personnaliser les couleurs ? =

Oui, toutes les couleurs (fond, texte, bordures, boutons) sont personnalisables via l'inspecteur du bloc.

= Le bloc est-il compatible avec mon thème ? =

Le bloc utilise des styles inline et est conçu pour être compatible avec la majorité des thèmes WordPress.

== Screenshots ==

1. Aperçu du bloc dans l'éditeur
2. Panneau de configuration des cartes
3. Options de personnalisation des couleurs
4. Rendu frontend des cartes produits

== Changelog ==

= 1.0.0 =
* Version initiale
* Support complet de WooCommerce
* Personnalisation avancée des cartes
* Animations au survol
* Ajout au panier AJAX
* Compatible HPOS

== Upgrade Notice ==

= 1.0.0 =
Première version stable du plugin.
