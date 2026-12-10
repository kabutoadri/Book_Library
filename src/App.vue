<template>
    <div class="app-shell">

        <AppHeader />

        <main class="main-content">
            <!-- Affichage dynamique de la page correspondant à la route actuelle -->
            <RouterView v-slot="{Component}">
                <!-- Conserve SearchView en mémoire pour retrouver les résultats et les paramètres de recherche lors du retour à cette page -->
                <!-- Affiche le composant correspondant à la route actuelle -->
                <KeepAlive include = "SearchView">

                    <component :is = "Component"/>
                </KeepAlive>
            </RouterView>
        </main>

        <AppFooter />

    </div>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
</script>