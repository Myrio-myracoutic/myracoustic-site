/* Lieux de réception recommandés (recommandation croisée, prospection lancée le 02/12/2026 ;
   on parle de recommandation, pas de partenariat, depuis le 10/12/2026).
   Règle : un lieu n'apparaît ici qu'après son accord pour être affiché. Rien d'inventé :
   chaque information vient du site officiel du lieu (source et date notées à côté),
   aucune photo sans autorisation écrite, aucune distance (règle du 19/11).
   Ajouter un lieu = ajouter un objet à cette liste, puis mettre à jour la date `modifie`
   de /lieux-recommandes dans app/sitemap.js. */
export const LIEUX = [
  {
    // Source : abbayedetrizay.com/mariages et /une-histoire-de-famille, consultées le 02/12/2026.
    // Accord de Sylvie (Abbaye) pour figurer ici : à confirmer par Myrio avant la mise en ligne.
    id: 'abbaye-de-trizay',
    nom: 'Abbaye de Trizay',
    commune: 'Bournezeau',
    departement: 'Vendée',
    resume:
      "Une abbaye cistercienne du XIIe siècle, consacrée en 1145, sur trois hectares au bord du Lay. Une famille la fait revivre depuis 2019 et y accueille des mariages à taille humaine.",
    reperes: [
      { label: 'Cérémonie', texte: "Dans le chœur de l'ancienne abbatiale" },
      { label: 'Cocktail', texte: 'Dans la cour du cloître' },
      { label: 'Dîner et soirée', texte: "Dans la Nef, jusqu'à 120 invités" },
    ],
    site: 'https://abbayedetrizay.com/mariages/',
    // Photo tirée du site de l'Abbaye (wp-content/uploads/2026/08/2Q3A2008), sans personne dessus.
    // Remise en ligne le 16/12 à la demande de Myrio, à titre d'aperçu : pas encore d'accord écrit
    // de Sylvie ni de nom de photographe — à retirer si besoin.
    photo: {
      src: '/lieux/abbaye-de-trizay-nef.jpg',
      largeur: 1200,
      hauteur: 800,
      alt: "La Nef de l'Abbaye de Trizay dressée pour un dîner de mariage, tables rondes sous les murs de pierre",
      credit: null,
    },
  },
  {
    // Source : valdecaratel.com (accueil, /le-site-1 et /vos-espaces-d-exeption), consultées le 09/12/2026.
    // Intérêt pour le partenariat exprimé par téléphone à Myrio le 09/12/2026. Remis en ligne le
    // 16/12 à titre d'aperçu, avant validation du texte par le lieu — à retirer si besoin.
    id: 'val-de-caratel',
    nom: 'Le Val de Caratel',
    commune: 'Louisfert',
    departement: 'Loire-Atlantique',
    resume:
      "Un château « à la française » du XVIIe siècle, inscrit aux Monuments historiques, blotti à mi-vallon entre étangs et forêts au pays de Châteaubriant. Il accueille mariages, fêtes de famille et séminaires, jusque dans son amphithéâtre de plein air.",
    reperes: [
      { label: 'Cérémonie', texte: "En extérieur, face au château et à l'étang" },
      { label: 'Réception', texte: 'Au Convivium, 140 invités à table' },
      { label: 'Hébergement', texte: "28 couchages sur place : l'Orangerie, l'Ermitage et la Closerie" },
    ],
    site: 'https://www.valdecaratel.com/',
  },
];
