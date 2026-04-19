# Emoji Search


## Description

Ce projet est une application web développée avec React qui permet de rechercher des emojis rapidement grâce à un champ de recherche.
L'utilisateur peut filtrer les emojis en tapant un mot-clé et copier un emoji en cliquant sur la ligne correspondante.

## Fonctionnalités

- Recherche d’emojis en temps réel
- Copie d’un emoji en un clic
- Architecture en composants React
- Interface simple et rapide

## Structure du projet

L’application est composée de trois composants principaux :

- Search
    - Affiche le titre du site
    - Contient le champ de recherche (input)
    - Gère l’état de la recherche
- Line
    - Représente une ligne de résultat
    - Affiche un emoji + sa description
    - Permet de copier l’emoji au clic
- Footer
    - Affiche les crédits du projet

## Fonctionnement

Une liste d’emojis (JSON) est utilisée comme base de données
Lorsqu’un utilisateur tape dans l’input :
- La liste est filtrée selon le texte saisi
- Chaque résultat est affiché via le composant Line
- Un clic sur une ligne copie automatiquement l’emoji dans le presse-papier

## Exemple de données

{
  "symbol": "😀",
  "title": "grinning face",
  "keywords": "face smile happy"
}

## Technologies utilisées

- React
- CSS

## Améliorations possibles

- Ajout de catégories d’emojis
- Historique des recherches
- Mode sombre

## Auteur

Projet réalisé par Margaux Mathar

## Licence

Ce projet est libre d'utilisation à des fins pédagogiques.