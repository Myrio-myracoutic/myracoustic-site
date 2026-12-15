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
];

/* En attente avant publication (ne pas ajouter à LIEUX) :
   - Le Val de Caratel (Louisfert) : texte pas encore validé par le lieu.
   - Photo de l'Abbaye de Trizay : pas d'accord écrit ni de nom de photographe. */
