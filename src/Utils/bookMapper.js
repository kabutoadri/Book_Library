/**
 * Nettoie une description provenant de Google Books.
 *
 * @param {string} description - Description HTML reçue de l'API
 * @returns {string} Description nettoyée
 */
export function cleanDescription(description) {

    // Vérification de la description
    if (!description) {
        return '';
    }

    // Transformation du HTML en document
    const parser = new DOMParser();
    const document = parser.parseFromString(description, 'text/html');

    // Suppression des éléments inutiles ou potentiellement dangereux
    document.querySelectorAll(
        'script, style, iframe, object, embed'
    ).forEach(element => element.remove());

    // Remplacement des sauts de ligne HTML
    document.querySelectorAll('br').forEach(element => {
        element.replaceWith('\n');
    });

    // Conservation des séparations entre les paragraphes
    document.querySelectorAll(
        'p, div, li, h1, h2, h3, blockquote'
    ).forEach(element => {
        element.append('\n');
    });

    // Extraction du texte
    let cleanText = document.body.textContent || '';

    // Nettoyage des espaces et des retours à la ligne
    cleanText = cleanText
        .replace(/\u00a0/g, ' ')
        .replace(/[ \t]+/g, ' ')
        .replace(/ *\n */g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();

    return cleanText;
}