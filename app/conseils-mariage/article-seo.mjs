/* Ce que Google et les IA lisent d'un article de la rubrique « Conseils mariage » :
   balises de la page (titre, description, adresse de référence, aperçu de partage) et données
   structurées (article signé et daté, questions fréquentes, fil d'Ariane).
   Même modèle que /guide-dj-mariage, pour que tous les articles se présentent de la même façon. */
const BASE = 'https://myracoustic.com';

export const RUBRIQUE = { chemin: '/conseils-mariage', nom: 'Conseils mariage' };

export function metadataArticle(a) {
  return {
    title: a.titreOnglet,
    description: a.description,
    alternates: { canonical: a.chemin },
    authors: [{ name: a.auteur }],
    openGraph: {
      type: 'article',
      url: a.chemin,
      title: a.titre,
      description: a.description,
      publishedTime: a.publie,
      modifiedTime: a.modifie,
      authors: [a.auteur],
      images: [{ url: a.image, width: 1500, height: 780, alt: a.imageAlt }],
    },
    twitter: { images: [a.image] },
  };
}

export function donneesStructurees(a) {
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.titre,
    description: a.description,
    inLanguage: 'fr-FR',
    datePublished: a.publie,
    dateModified: a.modifie,
    mainEntityOfPage: `${BASE}${a.chemin}`,
    image: `${BASE}${a.image}`,
    author: {
      '@type': 'Person',
      name: a.auteur,
      jobTitle: a.fonction,
      worksFor: { '@type': 'Organization', name: 'Myracoustic', url: BASE },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Myracoustic',
      url: BASE,
      logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` },
    },
  };
  const questions = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: a.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.r },
    })),
  };
  return [article, questions, filAriane([{ nom: a.titre, chemin: a.chemin }])];
}

/* Fil d'Ariane : Accueil › Conseils mariage › (page). */
export function filAriane(suite = []) {
  const etapes = [{ nom: 'Accueil', chemin: '/' }, RUBRIQUE, ...suite];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: etapes.map((e, i) => ({
      '@type': 'ListItem', position: i + 1, name: e.nom, item: `${BASE}${e.chemin}`,
    })),
  };
}
