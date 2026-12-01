<template>
    <aside class="filter-panel">
        <h2 class="filter-title">
            Affiner la recherche
        </h2>

        <!-- Filtre par auteur -->
        <div class="filter-group">
            <label for="filter-author">
                Auteur
            </label>

            <select id="filter-author" v-model="filters.author">
                <option value="">
                    Tous les auteurs
                </option>

                <option v-for="author in authors" :key="author" :value="author">
                    {{ author }}
                </option>
            </select>
        </div>

        <!-- Filtre par genre -->
        <div class="filter-group">
            <label for="filter-genre">
                Genre
            </label>

            <select id="filter-genre" v-model="filters.genre">
                <option value="">
                    Tous les genres
                </option>

                <option v-for="genre in genres" :key="genre" :value="genre">
                    {{ genre }}
                </option>
            </select>
        </div>

        <!-- Filtre par année -->
        <div class="filter-group">
            <label for="filter-year">
                Année de publication
            </label>

            <select id="filter-year" v-model="filters.year">
                <option value="">
                    Toutes les années
                </option>

                <option v-for="year in years" :key="year" :value="String(year)">
                    {{ year }}
                </option>
            </select>
        </div>

        <!-- Appliquer les filtres -->
        <button type="button" class="filter-apply" @click="applyFilters">
            Appliquer les filtres
        </button>

        <!-- Supprimer tous les filtres -->
        <button type="button" class="filter-reset" @click="resetFilters">
            Réinitialiser
        </button>
    </aside>
</template>

<script setup>
import { reactive } from 'vue'
import '../../css/FilterPanel.css'

// Listes des valeurs disponibles dans les filtres.
defineProps({
    authors: {
        type: Array,
        default: () => []
    },
    genres: {
        type: Array,
        default: () => []
    },
    years: {
        type: Array,
        default: () => []
    }
})

// Événements envoyés à SearchView.
const emit = defineEmits(['apply', 'reset'])

// Filtres sélectionnés par l'utilisateur.
const filters = reactive({
    author: '',
    genre: '',
    year: ''
})

// Envoie les filtres sélectionnés au parent.
function applyFilters() {
    emit('apply', { ...filters })
}

// Réinitialise les filtres et prévient le parent.
function resetFilters() {
    filters.author = ''
    filters.genre = ''
    filters.year = ''

    emit('reset')
}
</script>