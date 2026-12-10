import { Users, Armchair, UtensilsCrossed, MailOpen, ListMusic, ListChecks, Camera, UserPlus, MapPin, Ban, Mic } from 'lucide-react';

/* Portes d'entrée (16/11, demande de Myrio) : des pages qui captent une autre recherche que
   « dj mariage » — un outil pour organiser son mariage, un vidéaste, un photobooth — et montrent
   que tout est déjà compris avec le DJ. Chaque porte réutilise la page /mariage-sans-stress :
   seuls le haut de page, le bloc dédié et quelques questions changent (voir PorteSection.js).
   Une porte est une page indexée (demande de Myrio du 16/11) : à sa création, l'ajouter à
   app/sitemap.js, au pied de page (Footer.js) et à public/llms.txt, comme /organisation-mariage.

   Captures de l'application : écrans réels du compte de démonstration Camille Test (invités
   d'exemple), pris en 390 × 844 double densité (780 × 1688), comme /app-playlist-propositions.webp.

   Règles de contenu : rien d'inventé. Chaque phrase vient de docs/plateforme-fonctionnement.md
   ou de lib/formules.js, et chaque capture est un écran réel de l'application.
   La clé d'une porte doit exister dans PORTES_LABELS (app/lib/lead-source.js) : c'est elle
   qui est notée sur la demande (« porte-<clé> »). */
export const PORTES = {
  organisation: {
    slug: 'organisation',
    suivi: 'porte_organisation', // préfixe des événements de clic (GA4)
    navLabel: "L'application",
    hero: {
      label: 'Organisation de mariage',
      titre: "Une seule application pour organiser votre mariage.",
      sousTitre: "Invités, plan de table, menu, faire-part et playlists. Elle est comprise dans la prestation Myracoustic, avec le DJ, le son, la lumière et le film de votre soirée.",
    },
    section: {
      id: 'application',
      label: "L'application Myracoustic",
      titre: 'Tout ce qui se prépare avant le jour J, dans votre téléphone',
      intro: "Vous l'ouvrez à deux, sur téléphone ou sur ordinateur. Vos proches vous aident, vos invités répondent en ligne, et vous savez toujours où vous en êtes.",
      ecrans: [
        {
          cle: 'invites', icone: Users, titre: 'Invités et réponses', court: 'Invités',
          texte: "Vous ajoutez vos invités : leur invitation part par e-mail, ou par un lien à partager. Chacun répond en ligne, et une relance peut partir toute seule vers ceux qui n'ont pas répondu.",
          capture: { src: '/app-mariage-invites.webp', alt: "Application Myracoustic sur téléphone : 22 invités, 17 présents, 3 en attente, et le rappel automatique activé" },
        },
        {
          cle: 'plan-de-table', icone: Armchair, titre: 'Plan de table', court: 'Plan de table',
          texte: "Vous créez vos tables et placez chaque invité à sa place. Une alerte vous prévient si une table est trop pleine.",
          capture: { src: '/app-mariage-plan-de-table.webp', alt: "Application Myracoustic sur téléphone : plan de table avec la table d'honneur et quatre tables rondes, chaque invité à sa place" },
        },
        {
          cle: 'menu', icone: UtensilsCrossed, titre: 'Menu des invités', court: 'Menu',
          texte: "Chaque invité choisit son plat et signale ses allergies. Vous exportez un récapitulatif prêt pour votre traiteur.",
          capture: { src: '/app-mariage-menu.webp', alt: "Application Myracoustic sur téléphone : feuille pour le traiteur avec 29 couverts, les allergies et le total par plat" },
        },
        {
          cle: 'faire-part', icone: MailOpen, titre: 'Faire-part en ligne', court: 'Faire-part',
          texte: "Vous rédigez votre page d'invitation : horaires, accès, hébergement. Chaque invité la retrouve sur sa page personnelle.",
          capture: { src: '/app-mariage-faire-part.webp', alt: "Page d'invitation vue par un invité sur téléphone : message des mariés, réponse de présence et horaires de la journée" },
        },
        {
          cle: 'playlists', icone: ListMusic, titre: 'Playlists à deux', court: 'Playlists',
          texte: "Vous construisez vos playlists à votre rythme, en écoutant un extrait avant de choisir. Vos invités proposent leurs chansons : à vous d'accepter ou de refuser.",
          capture: { src: '/app-playlist-propositions.webp', alt: "Application Myracoustic sur téléphone : chansons proposées par les invités, à accepter ou refuser, au-dessus de la playlist de la soirée" },
        },
      ],
      // Contenu détaillé (16/11) : ce que cherche quelqu'un qui tape « application pour organiser son
      // mariage ». L'introduction se lit seule (définition), chaque bloc traite une question précise.
      details: {
        titre: "Organiser son mariage en ligne : tout ce que fait l'application",
        intro: "L'application Myracoustic est un espace en ligne pour préparer votre mariage : liste d'invités et réponses, plan de table, menu, faire-part, playlists et déroulé du jour J. Elle s'ouvre sur téléphone comme sur ordinateur, sans rien installer, et elle est comprise dans la prestation de votre DJ.",
        blocs: [
          { icone: Users, titre: "Liste d'invités et réponses en ligne",
            texte: "Vous ajoutez vos invités un par un. Avec une adresse e-mail, leur invitation personnelle part automatiquement ; sinon, vous partagez leur lien vous-même, par WhatsApp ou par SMS. Chacun indique s'il vient, avec combien d'adultes et d'enfants. Une relance automatique peut partir sept jours plus tard vers ceux qui n'ont pas répondu." },
          { icone: Armchair, titre: 'Plan de table',
            texte: "Vous créez vos tables, rondes, carrées ou rectangulaires, à leur taille réelle. Vos invités confirmés apparaissent tout seuls : vous placez chacun à sa place, en le faisant glisser ou en touchant un siège sur téléphone. Une alerte vous prévient si une table dépasse sa capacité, et le plan s'imprime." },
          { icone: UtensilsCrossed, titre: 'Menu, allergies et feuille pour le traiteur',
            texte: "Vous choisissez le service, à table ou en buffet. À table, chaque invité choisit ses plats. Vous pouvez aussi demander les allergies et les régimes, la boisson ou le nombre de parts de gâteau. Les réponses se comptent toutes seules, et vous imprimez une feuille prête pour votre traiteur." },
          { icone: MailOpen, titre: 'Faire-part en ligne et infos pratiques',
            texte: "Vous rédigez votre page d'invitation : un titre, un mot d'accueil, les horaires de la journée, l'adresse, l'accès, l'hébergement, le covoiturage. Un aperçu vous montre le rendu, et chaque invité retrouve ces informations sur sa page personnelle." },
          { icone: ListMusic, titre: 'Playlists de mariage, à deux et avec vos invités',
            texte: "Vous construisez vos playlists à votre rythme, en écoutant un extrait avant de choisir. Vos invités peuvent proposer leurs chansons : à vous d'accepter ou de refuser. Chaque playlist se rattache à un moment de la soirée." },
          { icone: ListChecks, titre: 'Déroulé du jour J, animations et surprises',
            texte: "Vous décrivez votre soirée moment par moment : vin d'honneur, dîner, soirée dansante. Vous y attachez la musique et les animations prévues, avec leurs consignes. Une animation ou une playlist peut rester une surprise pour l'un de vous deux." },
          { icone: Camera, titre: 'Photos des invités, par QR code',
            texte: "Le jour J, vos invités ajoutent leurs photos en scannant un QR code, sans créer de compte. Rien n'est visible pendant la fête : tout se révèle le lendemain, pour vous comme pour eux, à la manière d'un appareil photo jetable." },
          { icone: UserPlus, titre: 'Un accès pour vos proches et votre wedding planner',
            texte: "Vous avez chacun votre compte. Vous pouvez inviter vos témoins, votre famille, l'officiant de votre cérémonie laïque ou votre wedding planner : chacun a son propre accès." },
          { icone: MapPin, titre: 'Votre lieu, votre thème, vos couleurs',
            texte: "Vous indiquez votre lieu, ses contraintes techniques et quelques photos de la salle, ainsi que votre thème et vos couleurs. Nous adaptons le son et la lumière à votre univers." },
        ],
        // Liens vers les pages voisines du site (texte simple, ou lien quand `href` est présent).
        liens: [
          { t: 'Nous accompagnons les mariages à ' },
          { t: 'Nantes', href: '/dj-mariage-nantes' }, { t: ', ' },
          { t: 'Angers', href: '/dj-mariage-angers' }, { t: ', ' },
          { t: 'Rennes', href: '/dj-mariage-rennes' }, { t: ' et ' },
          { t: 'Saint-Nazaire', href: '/dj-mariage-saint-nazaire' },
          { t: '. À lire aussi : ' },
          { t: 'notre prestation de DJ pour votre mariage', href: '/mariage' }, { t: ' et ' },
          { t: 'les 7 questions à poser avant de choisir son DJ', href: '/guide-dj-mariage' }, { t: '.' },
        ],
      },
      pivot: {
        titre: 'Elle fait partie de la prestation, comme tout le reste',
        texte: "L'application n'est pas vendue seule : elle est ouverte aux couples que nous accompagnons, dès la signature. Avec elle, une seule équipe s'occupe de votre soirée.",
        inclus: [
          'DJ et animation de votre soirée',
          'Sonorisation adaptée à votre lieu',
          'Mise en lumière de la piste de danse',
          'Film souvenir de votre soirée, monté et offert sous un mois',
          "Application d'organisation, pour vous et vos proches",
        ],
      },
    },
    // Questions propres à la porte : affichées en tête de la FAQ et déclarées à Google (page.js).
    faq: [
      { q: "L'application est-elle payante ?",
        a: "Non. Elle est comprise dans notre prestation, quelle que soit la formule choisie." },
      { q: "Faut-il télécharger une application ?",
        a: "Non. Elle s'ouvre dans le navigateur de votre téléphone, de votre tablette ou de votre ordinateur : il n'y a rien à installer." },
      { q: "Peut-on utiliser l'application sans réserver Myracoustic ?",
        a: "Non. Elle est réservée aux couples que nous accompagnons : elle fait partie de la prestation, avec le DJ, le son, la lumière et le film de votre soirée." },
      { q: "Quand notre accès est-il ouvert ?",
        a: "Dès la signature de votre devis. Vous recevez un lien par e-mail pour créer votre compte, puis vous invitez votre moitié et vos proches." },
      { q: "Nos invités doivent-ils créer un compte ?",
        a: "Non. Chaque invité reçoit un lien personnel : il répond à l'invitation, choisit son menu et propose ses chansons, sans rien installer." },
      { q: "Peut-on imprimer le plan de table et la feuille pour le traiteur ?",
        a: "Oui. Le plan de table s'imprime, et la feuille pour le traiteur reprend le nombre de couverts, le total par plat et les allergies." },
    ],
  },

  /* Porte « mariage mixte » (09/12, demande de Myrio) : un DJ pour un couple de deux cultures.
     Page indexée : /dj-mariage-mixte. Ici, pas d'écrans à parcourir : une méthode en étapes
     (`etapes`), illustrée par une capture réelle de l'application (`visuel`).

     Règle de contenu : la page décrit notre façon de préparer la soirée (playlists, propositions
     des invités, déroulé, accès des proches, micro), le tout vérifiable dans
     docs/plateforme-fonctionnement.md et plateforme/lib/pack-contents.js. Elle ne cite aucune
     culture, aucune langue et aucun mariage précis : à ajouter seulement sur indication de Myrio
     (rien d'inventé). La cérémonie n'est pas citée non plus : sa sonorisation est en option dans
     la première formule. */
  mixte: {
    slug: 'mixte',
    suivi: 'porte_mixte',
    navLabel: 'Deux cultures',
    hero: {
      label: 'DJ mariage mixte',
      titre: "Deux cultures, deux familles, une seule piste de danse.",
      // « DJ spécialisé dans les mariages mixtes » : formule voulue par Myrio (10/12). Elle s'appuie
      // sur la méthode décrite plus bas, jamais sur un nombre de mariages ni sur une culture citée.
      sousTitre: "Votre DJ spécialisé dans les mariages mixtes, autour de Nantes, Rennes et Angers. Vos deux répertoires et vos traditions, préparés avec vous. Son, lumière et film de votre soirée : tout compris.",
      // Phrases qui défilent sous le titre (à la place de celles de /mariage-sans-stress).
      mots: [
        'Vos deux répertoires dans la même soirée',
        'Vos traditions à leur place',
        'Vos deux familles sur la piste',
        'Une soirée dont vous profitez vraiment',
      ],
    },
    section: {
      id: 'deux-cultures',
      label: 'Mariage mixte',
      titre: 'Vos deux cultures, réunies dans la même soirée',
      intro: "Un mariage mixte, ce sont deux répertoires, deux façons de faire la fête et des invités qui ne se connaissent pas encore. C'est notre spécialité : tout se prépare avec vous, bien avant le jour J.",
      etapes: [
        { titre: 'On commence par vous écouter',
          texte: "Un premier rendez-vous en visio, gratuit. Vous nous parlez de vos deux familles, des moments qui comptent pour chacune et de ce que vous ne voulez surtout pas entendre." },
        { titre: 'Vos deux répertoires, dans vos playlists',
          texte: "Dans votre application, chacun ajoute ses titres, en écoutant un extrait avant de choisir. Vos invités proposent aussi leurs chansons : à vous d'accepter ou de refuser." },
        { titre: 'Vos traditions, à leur place dans la soirée',
          texte: "Une entrée en musique, une danse de famille, un chant : vous l'inscrivez dans le déroulé de votre soirée, avec sa musique et vos consignes." },
        { titre: 'Le jour J, Myrio lit la piste',
          texte: "Il suit le déroulé prévu avec vous, puis adapte la musique en direct, selon la réaction de vos invités." },
      ],
      visuel: {
        src: '/app-playlist-propositions.webp',
        alt: "Application Myracoustic sur téléphone : chansons proposées par les invités, à accepter ou refuser, au-dessus de la playlist de la soirée",
        legende: "Un écran de l'application : les chansons proposées par vos invités, à accepter ou à refuser.",
      },
      // Contenu détaillé : ce que cherche quelqu'un qui tape « dj mariage mixte ». L'introduction
      // se lit seule (définition), chaque bloc répond à une inquiétude précise du couple.
      details: {
        titre: "DJ pour mariage mixte : comment se prépare la soirée",
        intro: "Un mariage mixte réunit deux cultures, parfois deux langues, souvent deux façons de faire la fête. Le rôle du DJ est de donner sa place à chacune, puis de réunir tout le monde sur la même piste. Myracoustic est spécialisé dans les mariages mixtes : tout se décide avec vous avant le jour J, dans votre application et lors de nos rendez-vous.",
        nomBlocs: 'points', // bouton « Voir les 2 autres points » sur téléphone
        blocs: [
          { icone: ListMusic, titre: 'Deux répertoires, une seule soirée',
            texte: "Chacun de vous construit ses playlists et les rattache à un moment de la soirée : vin d'honneur, dîner, soirée dansante. Vous décidez de ce qui accompagne le repas et de ce qui lance la piste." },
          { icone: Users, titre: 'Vos familles proposent leurs chansons',
            texte: "Depuis leur invitation en ligne, vos invités proposent leurs titres, sans créer de compte. Vous écoutez un extrait, puis vous acceptez ou refusez. Les incontournables de chaque famille arrivent jusqu'à vous." },
          { icone: ListChecks, titre: 'Les traditions de chaque culture, au bon moment',
            texte: "Chaque tradition devient un moment de votre déroulé, avec sa musique, sa durée, les personnes qui interviennent et vos consignes. Le jour J, nous suivons ce déroulé avec vous." },
          { icone: Ban, titre: 'Ce que vous ne voulez pas entendre',
            texte: "Vous indiquez vos coups de cœur, mais aussi vos interdits. C'est utile quand un titre ou un style ne convient pas à l'une des deux familles." },
          { icone: UserPlus, titre: 'Un proche de chaque famille pour vous aider',
            texte: "Vous pouvez inviter vos témoins ou des membres de vos familles dans l'application. Chacun a son propre accès, pour compléter les playlists et préparer les animations avec vous." },
          { icone: Mic, titre: 'Discours et prises de parole',
            texte: "Un micro sans fil est compris dans la prestation. Un proche peut prendre la parole, ou traduire un moment important pour les invités qui ne parlent pas français." },
        ],
        liens: [
          { t: 'Nous accompagnons les mariages à ' },
          { t: 'Nantes', href: '/dj-mariage-nantes' }, { t: ', ' },
          { t: 'Angers', href: '/dj-mariage-angers' }, { t: ', ' },
          { t: 'Rennes', href: '/dj-mariage-rennes' }, { t: ' et ' },
          { t: 'Saint-Nazaire', href: '/dj-mariage-saint-nazaire' },
          { t: '. À lire aussi : ' },
          { t: 'notre prestation de DJ pour votre mariage', href: '/mariage' }, { t: ', ' },
          { t: "l'application pour organiser votre mariage", href: '/organisation-mariage' }, { t: ' et ' },
          { t: 'les 7 questions à poser avant de choisir son DJ', href: '/guide-dj-mariage' }, { t: '.' },
        ],
      },
      pivot: {
        titre: 'Et tout le reste est compris',
        texte: "Une seule équipe prépare et anime votre soirée, du premier rendez-vous à la dernière danse. Vous avez un seul contact pour le DJ, le son, la lumière et le film.",
        inclus: [
          'DJ et animation de votre soirée',
          'Sonorisation adaptée à votre lieu',
          'Mise en lumière de la piste de danse',
          'Film souvenir de votre soirée, monté et offert sous un mois',
          "Application d'organisation, pour vous et vos proches",
        ],
      },
    },
    // Questions propres à la porte : affichées en tête de la FAQ et déclarées à Google (page.js).
    faq: [
      { q: "Qu'est-ce qu'un DJ spécialisé dans les mariages mixtes ?",
        a: "C'est un DJ qui prépare la soirée avec les deux cultures du couple : deux répertoires, les traditions de chaque famille et des invités qui n'ont pas les mêmes habitudes de fête. Chez Myracoustic, c'est une méthode : tout se décide avec vous avant le jour J." },
      { q: "Connaissez-vous la musique de nos deux cultures ?",
        a: "Chaque culture a ses titres incontournables, et c'est vous qui les connaissez le mieux. Vous nous les indiquez dans votre application, vos invités peuvent en proposer, et Myrio prépare la soirée à partir de là. Nous en parlons dès le premier rendez-vous." },
      { q: "Comment faire pour qu'aucune des deux familles ne se sente oubliée ?",
        a: "Nous fixons avec vous, avant le jour J, la place de chaque répertoire : les moments réservés à chaque culture et ceux où tout le monde se retrouve. Le soir même, Myrio adapte la musique à la réaction de la piste." },
      { q: "Peut-on prévoir des danses ou des rituels traditionnels ?",
        a: "Oui. Vous les inscrivez dans le déroulé de votre soirée, avec la musique, la durée et les personnes qui interviennent. Nous reprenons chaque détail avec vous un mois avant le mariage." },
      { q: "Nos familles peuvent-elles proposer des chansons ?",
        a: "Oui. Chaque invité reçoit un lien personnel et peut proposer ses chansons, sans créer de compte. C'est vous qui acceptez ou refusez chaque proposition." },
    ],
  },
};
