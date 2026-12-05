import LieuxPartenairesClient from './LieuxPartenairesClient';

// Page des lieux de réception partenaires (créée le 05/12/2026) : promise dans les e-mails de
// prospection des lieux (« nous présenterons votre lieu parmi nos lieux partenaires »).
// Deux publics : les couples qui cherchent une salle, et les lieux qui envisagent le partenariat.
const TITLE = 'Lieux de réception partenaires';
const DESCRIPTION =
  "Les lieux de réception avec qui Myracoustic travaille en partenariat pour vos mariages et événements : DJ, son, lumière et vidéo préparés avec l'équipe du lieu.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/lieux-partenaires' },
  openGraph: {
    url: '/lieux-partenaires',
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
    { '@type': 'ListItem', position: 2, name: 'Lieux partenaires', item: 'https://myracoustic.com/lieux-partenaires' },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FIL_JSON_LD) }}
      />
      <LieuxPartenairesClient />
    </>
  );
}
