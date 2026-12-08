<template>
    <!-- aside est une balise de contenu secondaire, lié au contenu principal -->
    <aside class="filter-panel">

        <h2 class="filter-title">
            Affiner la recherche
        </h2>

        <!-- Filtre par auteur -->
        <div class="filter-group">
            <label for="filter-author">
                Auteur
            </label>

            <!-- Selection par auteur récuperer du parent -->
            <select id="filter-author" v-model="filters.author">
                <option value="">
                    Tous les auteurs
                </option>

                <!-- Construit les auteurs disponible avec la liste des auteurs -->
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

            <!-- Selection par genre récuperer du parent -->
            <select id="filter-genre" v-model="filters.genre">
                <option value="">
                    Tous les genres
                </option>

                <!-- Construit les genres disponible avec la liste des genres -->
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

            <!-- Selection par année de publication récuperer du parent -->
            <select id="filter-year" v-model="filters.year">
                <option value="">
                    Toutes les années
                </option>

                <!-- Construit les années de publication disponible avec la liste des années de publication -->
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
import '../../css/styles.css'

// Listes des valeurs disponibles dans les filtres. Sert à la communiquation entre le parent et l'enfant.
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

// Événements envoyés à SearchView. De l'enfant vers le parent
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