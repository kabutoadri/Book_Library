<template>
        <!-- Carte présentant les informations principales d'un livre -->
        <article class="book-card">
        <!-- Affichage de la couverture du livre -->
        <div class="book-image">
            <img 
                v-if="book.imageLinks && book.imageLinks.thumbnail" 
                :src="book.imageLinks.thumbnail"
                :alt="book.title"
            >
            <!-- Message affiché si aucune couverture n'est disponible -->
            <p v-else>
                Couverture indisponible
            </p>
            </div>
            <!-- Affichage du titre du livre -->
            <h2>{{book.title}}</h2>
            <!-- Affichage du ou des auteurs -->
            <p>{{ (book.authors || []).join(', ') }}</p>
            <!-- Affichage de l'année de publication -->
            <p>{{(book.publishedDate || '').split('-')[0]||'Année inconnue'}}</p>

            <!-- Bouton permettant d'accéder à la page de détails du livre sélectionné -->
            <button 
            class="book-details-button"
            @click="$router.push(`/books/${bookId}`)">
                Voir les détails
            </button>
        </article>
</template>

<script>
   export default {
    // Nom du composant
    name: 'BookCard',
    // Définition des données reçues du composant parent
    props: {
        // Informations du livre récupérées depuis Google Books
        book: {
            type: Object,
            required: true
        },
        // Identifiant du livre utilisé pour accéder à sa page de détails
        bookId:{
            type: String,
            required: true
        }
    },
};
</script>
