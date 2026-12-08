<template>
    <header class="site-header">

        <div class="container header-content">

            <!-- Logo cliquable -->
            <a
                href="#/"
                class="logo"
                @click.prevent="goToSearch"
            >
                Book Library
            </a>

            <nav class="main-nav">

                <!-- Texte informatif, non cliquable -->
                <span class="nav-link">
                    Recherche de livres
                </span>

            </nav>

        </div>

    </header>
</template>


<script setup>
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

/**
 * Retourne à la page de recherche.
 * Si on se trouve déjà sur cette page,
 * recharge l'application pour réinitialiser son état.
 */
function goToSearch() {

    if (route.name === 'search') {

        // Rechargement complet de la page
        window.location.reload();

    } else {

        // Navigation vers la page de recherche
        router.push({ name: 'search' });

    }
}
</script>
