/* Article « Musique de mariage : que choisir à chaque moment de la journée » (rubrique Conseils mariage).

   Pourquoi cet article (Google Trends, 10/12) : « musique mariage » est recherché plus de deux fois plus
   que « dj mariage », et les gens cherchent par moment (entrée, église, mairie, gâteau, sortie).

   Règles de contenu :
   - signé Myrio : les conseils sont à relire par lui avant toute mise en ligne ou retouche ;
   - les « Chez Myracoustic » ne reprennent que des faits déjà validés ailleurs sur le site
     (guide-data.mjs, portes.js) : rien d'inventé, aucun prix, aucun mariage passé cité ;
   - les titres cités sont des chansons connues, données comme idées : jamais « la plus demandée chez nous ».

   Un texte est soit une phrase, soit une liste de morceaux { t, href? } (lien dans la phrase). */

export const ARTICLE = {
  chemin: '/conseils-mariage/musique-mariage',
  rubrique: 'Musique',
  titre: 'Musique de mariage : que choisir à chaque moment de la journée',
  // Balise <title> (le site ajoute « — Myracoustic ») : 60 caractères au plus.
  titreOnglet: 'Musique de mariage : que choisir à chaque moment',
  description: "Entrée à la cérémonie, sortie, vin d'honneur, gâteau, ouverture de bal : la musique à choisir à chaque moment de votre mariage, avec des idées de titres.",
  // Phrase de la page sommaire et des liens « À lire aussi ».
  resume: "Entrée à la cérémonie, vin d'honneur, gâteau, ouverture de bal, soirée : ce qu'il faut choisir à chaque moment, avec des idées de titres.",
  auteur: 'Myrio',
  fonction: 'DJ et fondateur de Myracoustic',
  publie: '2026-12-10',
  modifie: '2026-12-10',
  lecture: 9, // minutes (environ 1 800 mots)
  image: '/particuliers-hero.jpg',
  imageAlt: 'Musique de mariage : les conseils de Myracoustic',

  intro: [
    "Une journée de mariage compte huit moments où la musique joue un rôle : l'entrée à la cérémonie, la sortie, le vin d'honneur, l'entrée dans la salle, le repas, le gâteau, l'ouverture de bal et la soirée dansante. Chacun demande une musique différente.",
    "Je suis Myrio, DJ depuis 26 ans et fondateur de Myracoustic. Voici, moment par moment, ce qu'il faut choisir, les questions à vous poser et des idées de titres pour démarrer votre liste.",
  ],

  // Les 8 moments, dans l'ordre de la journée. `enBref` : la réponse en une ligne (sommaire).
  moments: [
    {
      id: 'entree-ceremonie',
      titre: "Musique d'entrée des mariés à la cérémonie",
      court: 'Entrée à la cérémonie',
      enBref: 'un morceau lent, qui monte doucement',
      textes: [
        "C'est le premier moment fort de la journée : tout le monde se lève et se retourne. Choisissez un morceau lent, qui monte doucement, et que vous aimez vraiment tous les deux. Vous l'entendrez toute votre vie avec la même émotion.",
        "Pensez à la durée. L'entrée du cortège prend souvent plus de temps qu'on ne l'imagine : prévoyez un morceau d'au moins trois minutes, ou deux morceaux, un pour le cortège et un pour votre propre entrée.",
      ],
      points: [
        { titre: "À l'église", texte: "La musique se décide avec le prêtre ou la paroisse. Les chansons profanes ne sont pas toujours acceptées pendant la célébration ; elles le sont plus souvent à la sortie. Posez la question dès la préparation." },
        { titre: 'À la mairie', texte: "La cérémonie est courte. Beaucoup de mairies acceptent une musique à l'entrée et à la sortie, mais ce n'est pas automatique : demandez-le au service de l'état civil, et demandez aussi qui la diffuse." },
        { titre: 'En cérémonie laïque', texte: "Vous êtes libres. C'est là que la musique compte le plus, parce qu'elle rythme toute la cérémonie : entrée, lectures, échange des alliances, sortie." },
      ],
      titres: [
        ['A Thousand Years', 'Christina Perri'],
        ['Canon en ré majeur', 'Johann Pachelbel'],
        ["Can't Help Falling in Love", 'Elvis Presley'],
        ['Hallelujah', 'Leonard Cohen'],
        ['Ave Maria', 'Franz Schubert'],
        ['Chœur des fiançailles (Lohengrin)', 'Richard Wagner'],
      ],
      conseil: "Demandez à la personne qui lance la musique de baisser le son progressivement quand vous arrivez devant l'officiant, plutôt que de couper net.",
      chezNous: "Nous sonorisons la cérémonie, laïque, religieuse ou symbolique, en salle comme en plein air : micro sans fil pour l'officiant, musiques d'entrée et de sortie, lectures.",
    },
    {
      id: 'sortie-ceremonie',
      titre: 'Musique de sortie de cérémonie',
      court: 'Sortie de cérémonie',
      enBref: 'un morceau joyeux, reconnu dès les premières notes',
      textes: [
        "Changement d'ambiance : vous êtes mariés, la tension retombe, vos invités applaudissent. Choisissez un morceau joyeux, que tout le monde reconnaît dès les premières notes, et qui démarre fort.",
        "Évitez les longues introductions : la sortie est rapide, et la musique doit être lancée avant que vous ayez fait trois pas.",
      ],
      titres: [
        ["Signed, Sealed, Delivered (I'm Yours)", 'Stevie Wonder'],
        ['Happy', 'Pharrell Williams'],
        ['All You Need Is Love', 'The Beatles'],
        ['Marry You', 'Bruno Mars'],
        ['Oh Happy Day', 'The Edwin Hawkins Singers'],
        ['Marche nuptiale', 'Felix Mendelssohn'],
      ],
      conseil: "Faites démarrer le morceau à l'instant où l'officiant vous présente comme mariés : c'est ce qui déclenche les applaudissements.",
    },
    {
      id: 'vin-honneur',
      titre: "Musique du vin d'honneur",
      court: "Vin d'honneur",
      enBref: 'une ambiance chaleureuse, qui laisse parler',
      textes: [
        "Pendant le vin d'honneur, vos invités se retrouvent, se présentent et vous félicitent. La musique accompagne les conversations, elle ne les couvre pas. Visez une ambiance chaleureuse et élégante : jazz, soul, bossa nova, chanson française, reprises acoustiques de titres connus.",
        "C'est aussi le bon moment pour faire plaisir aux plus anciens : ils sont attentifs, et ravis de reconnaître une chanson.",
      ],
      titres: [
        ['Fly Me to the Moon', 'Frank Sinatra'],
        ['L-O-V-E', 'Nat King Cole'],
        ['Lovely Day', 'Bill Withers'],
        ["Isn't She Lovely", 'Stevie Wonder'],
        ['La Vie en rose', 'Édith Piaf'],
        ['Sunday Morning', 'Maroon 5'],
      ],
      conseil: "Le bon volume : deux invités doivent pouvoir se parler sans hausser la voix.",
    },
    {
      id: 'entree-salle',
      titre: "Musique d'entrée des mariés dans la salle",
      court: 'Entrée dans la salle',
      enBref: 'un morceau rythmé, sur lequel on tape dans les mains',
      textes: [
        "Vos invités sont installés, on vous annonce, vous entrez. C'est le moment le plus énergique avant la soirée : choisissez un morceau rythmé, connu de tous, sur lequel on peut taper dans les mains.",
        "Vous pouvez garder un seul titre pour vous deux, ou en prévoir un autre pour vos témoins s'ils entrent avant vous.",
      ],
      titres: [
        ['I Gotta Feeling', 'The Black Eyed Peas'],
        ["Can't Stop the Feeling!", 'Justin Timberlake'],
        ['Crazy in Love', 'Beyoncé'],
        ['Uptown Funk', 'Mark Ronson et Bruno Mars'],
        ['Viva la Vida', 'Coldplay'],
        ['Eye of the Tiger', 'Survivor'],
      ],
      conseil: "Repérez à l'avance le passage sur lequel vous voulez entrer, souvent le refrain. Indiquez-le à votre DJ : il lancera le titre à cet endroit précis.",
    },
    {
      id: 'repas',
      titre: 'Musique pendant le repas',
      court: 'Repas',
      enBref: 'un fond musical, et un morceau par animation',
      textes: [
        "Le repas est le moment le plus long de la journée. La musique reste en fond, mais elle évite les blancs entre les plats. Gardez la même famille de styles que pendant le vin d'honneur, et montez un peu le rythme au fil des plats pour préparer la soirée.",
        "Pensez aussi aux musiques des animations : diaporama, discours, jeux, surprise de vos témoins. Chacune a souvent besoin d'un morceau précis, lancé au bon moment.",
      ],
      points: [
        { titre: 'Pendant les plats', texte: "Un fond musical, sans paroles trop présentes." },
        { titre: 'Pendant les discours', texte: "Le silence complet, et un micro qui fonctionne." },
        { titre: 'Pour chaque animation', texte: "Un morceau choisi, transmis à l'avance à votre DJ." },
      ],
      conseil: "Donnez à votre DJ la liste des animations et le nom de la personne qui les organise. Il se cale avec elle, et vous n'avez plus à y penser.",
    },
    {
      id: 'gateau',
      titre: 'Musique pour le gâteau',
      court: 'Gâteau',
      enBref: "un morceau festif à l'arrivée, plus doux pendant le service",
      textes: [
        "L'arrivée du gâteau ou de la pièce montée se joue en deux temps : un morceau festif pour l'entrée, souvent lumières baissées, puis une musique plus douce pendant la découpe et le service.",
      ],
      titres: [
        ['Sugar', 'Maroon 5'],
        ['Celebration', 'Kool & The Gang'],
        ['Love on Top', 'Beyoncé'],
        ['How Sweet It Is (To Be Loved by You)', 'Marvin Gaye'],
        ['Best Day of My Life', 'American Authors'],
        ['Les Champs-Élysées', 'Joe Dassin'],
      ],
      conseil: "Prévenez votre DJ et votre traiteur de l'heure du gâteau : la musique, la lumière et le service doivent partir ensemble.",
    },
    {
      id: 'ouverture-de-bal',
      titre: "Musique d'ouverture de bal",
      court: 'Ouverture de bal',
      enBref: 'une chanson qui raconte quelque chose de vous',
      textes: [
        "L'ouverture de bal, c'est votre première danse devant vos invités. Deux écoles : le slow, simple et émouvant, ou la chorégraphie préparée, qui surprend tout le monde. Dans les deux cas, choisissez une chanson qui raconte quelque chose de vous.",
        "Une chanson entière peut sembler longue quand on danse seuls au milieu de la piste. Vous pouvez demander une version raccourcie, ou inviter vos proches à vous rejoindre à la moitié du morceau.",
      ],
      titres: [
        ['Perfect', 'Ed Sheeran'],
        ['Thinking Out Loud', 'Ed Sheeran'],
        ['All of Me', 'John Legend'],
        ['At Last', 'Etta James'],
        ["L'Hymne à l'amour", 'Édith Piaf'],
        ["(I've Had) The Time of My Life", 'Bill Medley et Jennifer Warnes'],
      ],
      conseil: "Répétez votre danse sur la version exacte qui sera diffusée le jour J : même durée, même introduction. Transmettez cette version à votre DJ.",
    },
    {
      id: 'soiree-dansante',
      titre: 'Musique de la soirée dansante',
      court: 'Soirée dansante',
      enBref: "d'abord les titres que toutes les générations connaissent",
      textes: [
        "Une piste pleine toute la nuit ne tient pas à une liste de tubes : elle tient à l'ordre dans lequel ils arrivent. On commence par des titres que toutes les générations connaissent, pour que les grands-parents dansent avec les petits-enfants. Les styles plus marqués et les titres du moment viennent ensuite, quand la piste est lancée.",
        "Votre rôle n'est pas de programmer la soirée minute par minute. Donnez trois listes à votre DJ : vos incontournables, ce que vous ne voulez pas entendre, et les chansons liées à vos proches. Il construit le reste en regardant la piste.",
      ],
      titres: [
        ['September', 'Earth, Wind & Fire'],
        ['Dancing Queen', 'ABBA'],
        ['I Wanna Dance with Somebody', 'Whitney Houston'],
        ["Don't Stop Me Now", 'Queen'],
        ['Billie Jean', 'Michael Jackson'],
        ['Les Lacs du Connemara', 'Michel Sardou'],
        ['Les Démons de minuit', 'Images'],
        ['Alors on danse', 'Stromae'],
      ],
      conseil: "Une trentaine d'incontournables suffit pour une soirée. Au-delà, votre DJ n'a plus la place d'adapter la musique à vos invités.",
    },
  ],

  // La méthode, après les 8 moments.
  methode: {
    id: 'preparer',
    titre: 'Comment préparer vos musiques sans rien oublier',
    intro: "Six étapes suffisent. Faites-les à deux, un soir, avec de quoi écouter.",
    etapes: [
      "Listez les moments de votre journée, dans l'ordre : cérémonie, vin d'honneur, entrée dans la salle, repas, gâteau, ouverture de bal, soirée.",
      "Pour chaque moment, notez un titre précis ou, à défaut, une ambiance.",
      "Notez la version exacte : l'original, une reprise, une version courte. Deux versions d'une même chanson n'ont ni la même durée ni la même introduction.",
      "Écrivez vos incontournables, et ce que vous ne voulez pas entendre.",
      "Demandez à vos invités la chanson qui les fait danser : c'est la façon la plus sûre de remplir la piste.",
      "Transmettez le tout à votre DJ avant le mariage, puis faites-lui confiance pour le reste.",
    ],
    chezNous: {
      titre: "Chez Myracoustic, tout se prépare dans votre application",
      texte: "Vous construisez vos playlists à deux, à votre rythme, en écoutant un extrait avant de choisir. Chaque playlist se rattache à un moment de la soirée. Vos invités proposent leurs chansons, et c'est vous qui acceptez ou refusez. Le jour J, je lis la salle et j'adapte la musique pour que la piste reste pleine, des grands-parents aux copains.",
      lien: { href: '/organisation-mariage', t: "Découvrir l'application de mariage" },
      capture: {
        src: '/app-playlist-propositions.webp',
        alt: "Application Myracoustic sur téléphone : chansons proposées par les invités, à accepter ou refuser, au-dessus de la playlist de la soirée",
      },
    },
  },

  // Questions fréquentes : réponses en texte simple (reprises telles quelles dans les données pour Google).
  faq: [
    {
      q: 'Combien de chansons faut-il prévoir pour un mariage ?',
      r: "Une chanson dure en moyenne trois à quatre minutes : comptez 15 à 20 titres par heure de musique. Vous n'avez pas à tous les choisir. Préparez les titres des moments clés (entrée, sortie, gâteau, ouverture de bal) et une liste d'incontournables pour la soirée : votre DJ complète en fonction de la piste.",
    },
    {
      q: 'Qui choisit la musique du mariage : les mariés ou le DJ ?',
      r: "Les deux. Vous choisissez les titres des moments clés, vos incontournables et ce que vous ne voulez pas entendre. Le DJ construit l'enchaînement et l'adapte en direct à vos invités, sans s'enfermer dans une liste figée.",
      lien: { href: '/guide-dj-mariage', t: 'Les 7 questions à poser à un DJ' },
    },
    {
      q: "Peut-on passer n'importe quelle musique à l'église ?",
      r: "Pas toujours. La musique d'une cérémonie religieuse se décide avec le prêtre ou la paroisse. Les chansons profanes sont souvent réservées à la sortie. Posez la question dès les premiers rendez-vous de préparation.",
    },
    {
      q: 'Peut-on mettre de la musique à la mairie ?',
      r: "Souvent oui, pour l'entrée et la sortie, mais chaque mairie a ses règles. Demandez-le au service de l'état civil quand vous déposez votre dossier, et demandez qui diffuse la musique et sur quel matériel.",
    },
    {
      q: 'Quelle musique choisir pour un mariage de deux cultures ?',
      r: "Les deux répertoires ont leur place, à des moments choisis ensemble : pendant le repas, à l'ouverture de bal, sur la piste. Chacun de vous construit ses playlists, et les invités des deux familles proposent leurs chansons.",
      lien: { href: '/dj-mariage-mixte', t: 'DJ pour mariage mixte' },
    },
  ],

  conclusion: "La bonne musique de mariage n'est pas celle des classements : c'est celle qui vous ressemble, jouée au bon moment. Si vous voulez en parler pour votre mariage, commencez par vérifier que votre date est libre : je vous rappelle ensuite pour faire connaissance et comprendre ce que vous imaginez.",
};
