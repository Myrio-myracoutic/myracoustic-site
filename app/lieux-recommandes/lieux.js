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
  },
  {
    // Source : valdecaratel.com (accueil, /le-site-1 et /vos-espaces-d-exeption), consultées le 09/12/2026.
    // Intérêt pour le partenariat exprimé par téléphone à Myrio le 09/12/2026. Texte à faire valider
    // par le lieu avant la mise en ligne. Pas de photo tant que le lieu n'en a pas autorisé une par
    // écrit, avec le nom du photographe (même champ `photo` que l'Abbaye de Trizay).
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
