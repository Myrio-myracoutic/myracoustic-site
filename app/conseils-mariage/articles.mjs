/* Liste des articles de la rubrique « Conseils mariage », du plus récent au plus ancien.
   Sert à la page sommaire (/conseils-mariage) et aux liens « À lire aussi » en bas de chaque article.

   Ajouter un article :
   1. copier le dossier `musique-mariage/` (contenu.mjs + page.js) sous un nouveau nom ;
   2. l'ajouter EN TÊTE de la liste ci-dessous ;
   3. l'ajouter dans `app/sitemap.js` et dans `public/llms.txt`.
   Le test `tests/conseils-articles.test.mjs` vérifie les longueurs, les ancres et le plan du site. */
import { ARTICLE as MUSIQUE } from './musique-mariage/contenu.mjs';
import { GUIDE_TITLE, ARTICLE as GUIDE } from '../guide-dj-mariage/guide-data.mjs';

export const ARTICLES = [
  {
    chemin: MUSIQUE.chemin, rubrique: MUSIQUE.rubrique, titre: MUSIQUE.titre, resume: MUSIQUE.resume,
    modifie: MUSIQUE.modifie, lecture: MUSIQUE.lecture,
  },
  {
    // Article plus ancien, resté à son adresse d'origine (déjà connue de Google et liée dans nos e-mails).
    chemin: '/guide-dj-mariage', rubrique: 'Choisir son DJ', titre: GUIDE_TITLE,
    resume: "Les questions à poser à un DJ de mariage avant de signer, la réponse à attendre, et ce que nous faisons chez Myracoustic.",
    modifie: GUIDE.modifie, lecture: 5,
  },
];

export const autresArticles = (chemin) => ARTICLES.filter((a) => a.chemin !== chemin);

export const dateFr = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});
