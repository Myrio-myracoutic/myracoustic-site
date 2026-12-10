import ConseilsClient from './ConseilsClient';
import { ARTICLES } from './articles.mjs';
import { RUBRIQUE, filAriane } from './article-seo.mjs';

const BASE = 'https://myracoustic.com';
const TITRE = 'Conseils mariage : musique, DJ et organisation';
const DESCRIPTION =
  "Les conseils de Myrio, DJ depuis 26 ans, pour préparer votre mariage : la musique à chaque moment de la journée, les questions à poser à un DJ avant de signer.";

export const metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: RUBRIQUE.chemin },
  openGraph: {
    type: 'website',
    url: RUBRIQUE.chemin,
    title: TITRE,
    description: DESCRIPTION,
    images: [{ url: '/particuliers-hero.jpg', width: 1500, height: 780, alt: 'Conseils mariage Myracoustic' }],
  },
  twitter: { images: ['/particuliers-hero.jpg'] },
};

// La liste des articles, dans l'ordre affiché.
const LISTE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: TITRE,
  description: DESCRIPTION,
  inLanguage: 'fr-FR',
  url: `${BASE}${RUBRIQUE.chemin}`,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: ARTICLES.map((a, i) => ({
      '@type': 'ListItem', position: i + 1, name: a.titre, url: `${BASE}${a.chemin}`,
    })),
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LISTE_JSON_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(filAriane()) }} />
      <ConseilsClient />
    </>
  );
}
