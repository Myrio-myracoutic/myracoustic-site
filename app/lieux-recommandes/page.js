import LieuxRecommandesClient from './LieuxRecommandesClient';

// Page des lieux de réception recommandés (créée le 05/12/2026 sous /lieux-partenaires, renommée
// le 10/12/2026 avant toute mise en ligne : les lieux préfèrent parler de recommandation que de
// partenariat). Deux publics : les couples qui cherchent une salle, et les lieux qui envisagent
// de nous recommander.
const TITLE = 'Lieux de réception recommandés';
const DESCRIPTION =
  "Les lieux de réception que Myracoustic recommande pour vos mariages et événements : DJ, son, lumière et vidéo préparés avec l'équipe du lieu.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/lieux-recommandes' },
  openGraph: {
    url: '/lieux-recommandes',
    title: `${TITLE} | Myracoustic`,
    description: DESCRIPTION,
    images: [{ url: '/particuliers-hero.jpg', width: 1500, height: 780, alt: 'Mariage Myracoustic' }],
  },
  twitter: { images: ['/particuliers-hero.jpg'] },
};

const FIL_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://myracoustic.com/' },
    { '@type': 'ListItem', position: 2, name: 'Lieux recommandés', item: 'https://myracoustic.com/lieux-recommandes' },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FIL_JSON_LD) }}
      />
      <LieuxRecommandesClient />
    </>
  );
}
