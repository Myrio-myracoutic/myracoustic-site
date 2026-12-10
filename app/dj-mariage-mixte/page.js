import MariageSansStressClient from '../mariage-sans-stress/MariageSansStressClient';
import { PORTES } from '../mariage-sans-stress/portes';

// Recherche visée : « dj mariage mixte » (et ses proches : dj mariage multiculturel, dj pour
// mariage de deux cultures). Titre sous 70 caractères avec « — Myracoustic » (limite de Bing).
const TITLE = "DJ mariage mixte : deux cultures, une seule piste";
const DESCRIPTION =
  "DJ spécialisé dans les mariages mixtes à Nantes, Rennes et Angers : vos deux répertoires et vos traditions, préparés avec vous. Son, lumière et film compris.";

// Porte d'entrée « mariage mixte » (voir mariage-sans-stress/portes.js) : page d'arrivée des
// publicités pour les couples de deux cultures qui cherchent leur DJ.
// Page indexée (demande de Myrio du 09/12) : elle doit aussi être trouvée par une recherche
// classique. Elle est donc dans app/sitemap.js, liée depuis le pied de page et depuis /mariage,
// et ses questions propres sont déclarées à Google ci-dessous.
// /mariage-sans-stress, dont elle reprend la trame, reste non indexée : pas de contenu en double.
export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/dj-mariage-mixte' },
  openGraph: {
    url: '/dj-mariage-mixte',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/particuliers-hero.jpg', width: 1500, height: 780, alt: 'Mariage Myracoustic' }],
  },
  twitter: { images: ['/particuliers-hero.jpg'] },
};

// Fil d'Ariane : situe la page dans le site (Accueil › Mariage › DJ mariage mixte).
const FIL_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://myracoustic.com/" },
    { "@type": "ListItem", position: 2, name: "Mariage", item: "https://myracoustic.com/mariage" },
    { "@type": "ListItem", position: 3, name: "DJ mariage mixte", item: "https://myracoustic.com/dj-mariage-mixte" },
  ],
};

// Uniquement les questions propres à cette porte : elles sont affichées en tête de la FAQ.
const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PORTES.mixte.faq.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FIL_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <MariageSansStressClient porte="mixte" />
    </>
  );
}
