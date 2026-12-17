
import axios from 'axios';

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

const RESULTS_PER_REQUEST = 20;
const MAX_RESULTS = 40;

// Configuration Axios
const api = axios.create({
    baseURL: 'https://www.googleapis.com/books/v1',
    timeout: 10000
});

/**
 * Recherche jusqu'à 40 livres sur Google Books.
 *
 * @param {string} query - Texte recherché
 * @param {string} searchType - Type de recherche (book ou author)
 * @returns {Promise<Object>} Réponse contenant les livres
 */
export async function searchBooks(query, searchType = 'book') {
      console.log('SERVICE GOOGLE BOOKS : DEBUT DE LA FONCTION');
    const searchQuery = query.trim();

    if (!searchQuery) {
        throw new Error('La recherche ne peut pas être vide.');
    }

    if (!API_KEY) {
        throw new Error('La clé Google Books API est manquante.');
    }

    // Définition du champ dans lequel effectuer la recherche
    const apiQuery = searchType === 'author'
        ? `inauthor:"${searchQuery.replace(/"/g, '')}"`
        : `intitle:"${searchQuery.replace(/"/g, '')}"`;

    try {

        let allBooks = [];
        let totalItems = 0;
        let startIndex = 0;

        // Récupération des résultats par groupes de 20
        while (allBooks.length < MAX_RESULTS) {

            const response = await api.get('/volumes', {
                params: {
                    q: apiQuery,
                    key: API_KEY,
                    printType: 'books',
                    maxResults: RESULTS_PER_REQUEST,
                    startIndex: startIndex,
                    orderBy: 'relevance'
                }
            });

            const data = response.data;

            totalItems = data.totalItems || 0;

            const books = data.items || [];
           

            // Arrêt si aucun résultat supplémentaire
            if (books.length === 0) {
                break;
            }

            allBooks.push(...books);
           
            // Mise à jour de l'index
            startIndex += books.length;

            // Arrêt lorsque tous les résultats sont récupérés
            if (startIndex >= totalItems) {
                break;
            }
        }

        return {
            kind: 'books#volumes',
            totalItems: totalItems,
            items: allBooks.slice(0, MAX_RESULTS)
        };

    } catch (error) {

        console.error(
            'Erreur lors de la requête Google Books :',
            error.response?.data || error.message
        );

        throw error;
    }
}


/**
 * Récupère les détails d'un livre à partir de son identifiant.
 *
 * @param {string} workId - Identifiant Google Books du livre
 * @returns {Promise<Object>} Informations du livre
 */
export async function getBookById(workId) {
    

    if (!workId) {
        throw new Error("L'identifiant du livre est manquant.");
    }

    if (!API_KEY) {
        throw new Error('La clé Google Books API est manquante.');
    }

    try {

        const response = await api.get(`/volumes/${workId}`, {
            params: {
                key: API_KEY
            }
        });
        
        return response.data;

    } catch (error) {

        console.error(
            'Erreur lors de la récupération du livre :',
            error.response?.data || error.message
        );

        throw error;
    }
}
