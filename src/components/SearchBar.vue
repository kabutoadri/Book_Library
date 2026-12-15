<template>
    <form class="search-bar" @submit.prevent="submitSearch('book')">

        <input
            type="search"
            v-model="query"
            placeholder="Saisir un titre de livre ou un nom d'auteur..."
            aria-label="Saisir un titre de livre ou un nom d'auteur"
        >

        <div class="search-actions">

            <button type="submit">
                Rechercher un livre
            </button>

            <button
                type="button"
                @click="submitSearch('author')"
            >
                Rechercher un auteur
            </button>

        </div>

    </form>
</template>


<script setup>
import { ref } from 'vue';

const emit = defineEmits(['search']);

const query = ref('');

/**
 * Transmet la recherche au composant parent.
 *
 * @param {string} searchType - Type de recherche
 */
function submitSearch(searchType) {

    emit('search', {
        query: query.value.trim(),
        searchType: searchType
    });
}
</script>