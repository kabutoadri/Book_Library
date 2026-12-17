# Book_Library

## Introduction
Interface Web faite en Vue.js 3 avec composition API. Le projet à été réalisé en groupe de trois comportant Nadia Abdi Mohamoud, Marc Schilter et Adriano Alves Morais. L'interface Web permet de rechercher des livres par mot-clé en utilisant l'API de Google Books. Une page de détail est accessible pour le livre recherché. Nous avons également implémenté un trie par pertinence, Titre et Date de publication. De plus il est possible de filtrer les résultats par Auteur, Genre, Année de publication. Étant données que les filtres sont crées en récuperant les données de l'API, il se peut qu'il y ait des auteurs identique mais écrit différemment ce qui crée deux filtres différents. Par exemple: "J. K. Rowling", "J.K. Rowling" et "Joanne K. Rowling".

## Architecture du projet
```text

Book_Library/
│
├── index.html
├── README.md
├── package.json
├── package-lock.json
├── vite.config.js
├── .env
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
    ├── stores/
    │   ├── searchStore.js
    │   └── libraryStore.js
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
  - **stores/** : gère les données partagées entre les composants et les différentes vues.
  - **utils/** : contient les fonctions utilitaires, notamment la transformation des données reçues de l'API.

Cette organisation permet de faciliter la maintenance, la réutilisation du code et l'évolution du projet.

## Installation du projet

Avant d'éxecuter le projet, il faut créer un fichier ".env" à partir de l'exemple ".env.example". Il faut également créer une clé API GoogleBooks, la renseigner dans le fichier .env et finalement installer les dépendances nécéssaire.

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