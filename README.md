# Book_Library

## Introduction
Book Library est une application web développée avec Vue.js 3. Nous avons choisi d'utiliser la Composition API de Vue.js, car elle permet d'organiser le code par fonctionnalité et favorise la réutilisation de la logique entre les composants.

L'application permet d’explorer le catalogue de Google Books et de découvrir des livres à partir des informations fournies par son API. 

Le projet à été réalisé en groupe de trois comportant: Nadia Abdi Mohamoud, Marc Schilter et Adriano Alves Morais.

## Technologies utilisées

- **Vue.js 3** : framework JavaScript utilisé pour développer l'interface.
- **JavaScript** : langage utilisé pour la logique de l'application.
- **HTML5 et CSS3** : structure et mise en forme de l'interface.
- **Axios** : gestion des requêtes HTTP vers l'API.
- **Google Books API** : récupération des informations sur les livres.



## Architecture du projet
```text

Book_Library/
│
├── index.html
├── README.md
├── package.json
├── package-lock.json
├── vite.config.js
├── .env.example
├── .gitignore
├── .gitattributes
│
├── css/
│   └── styles.css
│
└── src/
    ├── main.js
    ├── App.vue
    │
    ├── router/
    │   └── index.js
    │
    ├── views/
    │   ├── SearchView.vue
    │   └── BookDetailView.vue
    │
    ├── components/
    │   ├── AppHeader.vue
    │   ├── AppFooter.vue
    │   ├── SearchBar.vue
    │   ├── FilterPanel.vue
    │   ├── BookCard.vue
    │   ├── Pagination.vue
    │   ├── BookInfo.vue
    │   ├── ErrorMessage.vue
    │   ├── LoadingSpinner.vue
    │   └── SortSelect.vue
    │
    ├── services/
    │   └── GoogleBooksApi.js
    │
    ├── utils/
    │   ├── bookMapper.js
    │   └── bookSorting.js
    │
    └── Maquettes/
        ├── Canva
        │   └── Wireframes de la Book Library.pdf
        │
        └── Figma
            ├── 01 · Desktop — Page de recherche.png
            ├── 02 · Desktop — Détails du livre.png
            ├── 03 · Mobile — Responsive.png
            └── 04 · Navigation — User Flow.png

```

## Organisation du projet

Le projet est organisé de manière modulaire afin de séparer les différentes responsabilités de l'application.

- **index.html** : point d'entrée de l'application.
- **css/** : contient la feuille de style principale `styles.css`, qui regroupe les styles visuels de l'ensemble du projet.
- **src/** : contient le code de l'application Vue.js 3.
  - **main.js** : initialise l'application Vue.js.
  - **App.vue** : définit la structure générale de l'application.
  - **router/** : gère la navigation entre les différentes pages.
  - **views/** : contient les vues principales, notamment la recherche et les détails d'un livre.
  - **components/** : regroupe les composants réutilisables de l'interface.
  - **services/** : centralise les communications avec l'API Google Books.
  - **utils/** : contient les fonctions utilitaires, notamment la transformation des données reçues de l'API.

Cette organisation permet de faciliter la maintenance, la réutilisation du code et l'évolution du projet.



## Installation du projet

Avant d'éxecuter le projet, il faut créer un fichier `.env` à partir de l'exemple `.env.example`. Il faut également créer une clé API GoogleBooks, la renseigner dans le fichier .env et finalement installer les dépendances nécéssaire.

Avant d'installer des dépendances assurez vous d'avoir installer node.js pour profiter de l'installateur **npm**. Une fois les prérequis validé, ouvrez le projet dans un IDE comme VsCode, puis ouvrer une instance du terminal et rentrez la commande suivante:

```bash
npm install
```

## Utilisation

Pour démmarrer le projet taper la commande suivante dans le terminal de votre IDE:

```bash
npm run dev
```

Cette commande a pour effet d'éxécuter le projet sur un serveur local de developpement. Ensuite, vous pouvez taper l'url suivante pour afficher l'interface Web sur votre navigateur: **http://localhost:5173/**

## Fonctionnalités

L'application propose plusieurs fonctionnalités permettant de faciliter la recherche et la consultation de livres. Elle offre notamment des options de tri et de filtrage des résultats, ainsi qu'un accès à une page détaillée pour chaque livre.

- **Rechercher des livres par titre ou par auteur** grâce à l’API Google Books.

  Page de recherche :

  ![Page de recherche vide](imgs/SearchPageEmpty.png)

  Affichage des résultats :

  ![Résultats de recherche](imgs/SearchResults.png)

- **Consulter la fiche détaillée d’un livre.**

  Fiche détaillée :

  ![Fiche détaillée d'un livre](imgs/BookCard.png)
  

- **Trier les résultats** par pertinence, par titre ou par date de publication.

  Options de tri :

  ![Options de tri](imgs/Tri.png)

- **Filtrer les résultats** par auteur, par genre ou par année de publication.

  Filtres disponibles :

  ![Filtres](imgs/Filters.png)

- **Parcourir les résultats de recherche sur plusieurs pages** grâce à la pagination.

  Pagination des résultats :

  ![Pagination](imgs/Pagination.png)
## Limites de l'API Google Books
**1. Informations parfois incohérentes**

L'API Google Books peut parfois fournir des informations incorrectes ou incomplètes pour certains livres. Par exemple, lors d'une recherche par auteur, *The Secret of Secrets* de Dan Brown apparaît avec un titre provisoire (« Untitled TW 323645 ») et un auteur incorrect (« Transworld Publishers Limited »). Pourtant, lorsqu'on ouvre sa fiche détaillée, le titre et l'auteur sont correctement affichés.
Ce problème semble être isolé et provient des données fournies par l’API, et non du fonctionnement de l'application. Le choix a été de conserver le fonctionnement actuel plutôt que d'ajouter un traitement spécifique pour un seul résultat.


**2. Différentes écritures pour un même auteur**

Les filtres de l'application étant générés à partir des données retournées par l'API, il est possible qu'un même auteur apparaisse sous plusieurs formes d'écriture. Par exemple: "J. K. Rowling", "J.K. Rowling" et "Joanne K. Rowling". L'application va considérer ces différentes écritures comme des valeurs distinctes, elles peuvent donc apparaitre comme plusieurs filtres, même si elles désignent le même auteur.
