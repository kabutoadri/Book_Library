<template>
    <form class="search-bar" @submit.prevent="submitSearch">

        <!-- Champ de recherche -->
        <input
            type="search"
            v-model="query"
            placeholder="Rechercher un livre..."
            aria-label="Rechercher un livre ou un auteur"
        >

        <!-- Choix du type de recherche -->
        <select
            v-model="searchType"
            class="search-type"
            aria-label="Type de recherche"
        >
            <option value="book">Titre</option>
            <option value="author">Auteur</option>
        </select>

        <!-- Bouton unique -->
        <button type="submit">
            Rechercher
        </button>

    </form>
</template>

<script setup>
import { ref } from 'vue';

const emit = defineEmits(['search']);

const query = ref('');
const searchType = ref('book');

/**
 * Transmet la recherche au composant parent.
 */
function submitSearch() {

    emit('search', {
        query: query.value.trim(),
        searchType: searchType.value
    });
}
</script>