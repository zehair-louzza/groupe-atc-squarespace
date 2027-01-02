/* Contenu des pages métiers et des questions fréquentes — GROUPE ATC
 * Règle : les prestations viennent de data/services.json ; les engagements de data/site.json.
 * Les explications décrivent la prestation sans ajouter de tarif, de délai, de marque ni de certification.
 */
export const TRADE_PAGES = [
  {
    id: 'plomberie', file: 'plomberie.html', name: 'Plomberie',
    title: 'Plombier à Paris et en Île-de-France',
    description: 'Plomberie à Paris et en Île-de-France : dépannage, recherche de fuite, installation sanitaire et mise en sécurité. Devis écrit en moins de 48 h.',
    h1: 'Plomberie à Paris<br>et en Île-de-France.',
    lead: 'Fuite, évacuation bouchée, équipement sanitaire à poser ou à remplacer : un périmètre écrit avant d’intervenir, pour les logements comme pour les locaux professionnels.',
    items: {
      'Dépannage': 'Robinet, évacuation, chasse d’eau ou arrivée d’eau qui ne fonctionne plus : nous identifions la cause puis proposons la réparation adaptée.',
      'Recherche de fuite': 'Trace d’humidité, compteur qui tourne sans utilisation, baisse de pression : l’origine est recherchée avant de décider des travaux.',
      'Installation sanitaire': 'Pose ou remplacement d’équipements sanitaires et raccordement aux réseaux existants.',
      'Mise en sécurité': 'Isolement de la partie concernée pour limiter les dégâts, en attendant la réparation définitive.',
    },
    prepare: ['L’endroit de la fuite ou de la panne, et depuis quand', 'L’emplacement de l’arrivée d’eau générale', 'L’étage, l’accès et la présence éventuelle d’un gardien', 'Si possible, des photos prêtes à nous envoyer par courriel'],
    faq: [
      ['Que faire en attendant le plombier en cas de fuite ?', 'Fermez l’arrivée d’eau générale, puis éloignez les appareils électriques de la zone humide si vous pouvez le faire sans danger. Prenez des photos des dégâts pour votre assurance et prévenez vos voisins si l’eau peut les atteindre.'],
      ['Comment savoir si j’ai une fuite cachée ?', 'Fermez tous les robinets et relevez votre compteur d’eau, puis relevez-le de nouveau quelques heures plus tard sans avoir utilisé d’eau. S’il a tourné, une fuite est probable et une recherche est utile.'],
    ],
    related: ['renovation', 'electricite'],
  },
  {
    id: 'electricite', file: 'electricite.html', name: 'Électricité',
    title: 'Électricien à Paris et en Île-de-France',
    description: 'Électricité à Paris et en Île-de-France : dépannage, installation, tableau électrique et levée de réserves. Techniciens habilités, devis en moins de 48 h.',
    h1: 'Électricité à Paris<br>et en Île-de-France.',
    lead: 'Panne, tableau à reprendre, nouvelle installation ou réserves à lever après un contrôle : des techniciens habilités et un périmètre écrit avant chaque intervention.',
    items: {
      'Dépannage électrique': 'Coupure partielle, disjoncteur qui saute, prise ou éclairage hors service : recherche de la cause, puis réparation validée avec vous.',
      'Installation électrique': 'Création ou modification de circuits, de prises et de points d’éclairage, selon l’usage du lieu.',
      'Tableau électrique': 'Intervention sur le tableau et ses protections, avec repérage des circuits.',
      'Levée de réserves': 'Correction des points relevés dans un rapport de contrôle, à partir du document que vous nous transmettez.',
    },
    prepare: ['Les pièces ou circuits touchés, et ce qui a déclenché la panne', 'Une photo du tableau électrique, sans l’ouvrir ni le démonter', 'Le rapport de contrôle, s’il s’agit de lever des réserves', 'Les horaires pendant lesquels le courant peut être coupé'],
    faq: [
      ['Mon disjoncteur saute sans arrêt : que faire ?', 'Débranchez les appareils du circuit concerné, puis réenclenchez une seule fois. S’il saute encore, laissez-le coupé et contactez-nous. En cas d’odeur de brûlé, de fumée ou d’étincelles, n’y touchez pas, éloignez-vous et appelez le 18 ou le 112.'],
      ['Pouvez-vous lever les réserves d’un rapport de contrôle électrique ?', 'Oui, la levée de réserves fait partie de nos prestations. Transmettez-nous le rapport : le devis reprend les points à corriger. Le contrôle réglementaire lui-même n’est pas réalisé par GROUPE ATC.'],
    ],
    related: ['plomberie', 'renovation'],
  },
  {
    id: 'serrurerie', file: 'serrurerie.html', name: 'Serrurerie',
    title: 'Serrurier à Paris et en Île-de-France',
    description: 'Serrurerie à Paris et en Île-de-France : ouverture de porte, remplacement de serrure et mise en sécurité. Périmètre annoncé avant d’intervenir.',
    h1: 'Serrurerie à Paris<br>et en Île-de-France.',
    lead: 'Porte claquée, serrure à remplacer ou accès à sécuriser : le périmètre et le prix sont définis avec vous avant d’intervenir.',
    items: {
      'Ouverture de porte': 'Porte claquée ou clé perdue : la méthode dépend de la porte et de la serrure. Un justificatif d’occupation peut vous être demandé.',
      'Remplacement de serrure': 'Remplacement d’une serrure ou d’un cylindre usé, bloqué ou dont les clés ont été perdues.',
      'Mise en sécurité': 'Fermeture provisoire ou renforcement d’un accès après une effraction ou une dégradation.',
    },
    prepare: ['Porte claquée ou fermée à clé', 'Une photo de la porte et de la serrure', 'Une pièce d’identité et un justificatif d’occupation', 'En copropriété ou en location, l’accord nécessaire pour changer la serrure'],
    faq: [
      ['Que faire après une effraction ?', 'Ne touchez à rien avant d’avoir contacté la police ou la gendarmerie, puis prenez des photos et prévenez votre assurance. Nous pouvons ensuite mettre l’accès en sécurité et proposer un devis pour la réparation définitive.'],
      ['Faut-il toujours changer la serrure après une porte claquée ?', 'Non. Une porte simplement claquée peut souvent être ouverte sans remplacement. Si un remplacement est nécessaire, il vous est expliqué et chiffré avant d’être réalisé.'],
    ],
    related: ['menuiserie', 'electricite'],
  },
  {
    id: 'renovation', file: 'renovation-interieure.html', name: 'Rénovation intérieure',
    title: 'Rénovation intérieure à Paris et en Île-de-France',
    description: 'Rénovation intérieure à Paris et en Île-de-France : peinture, plaques de plâtre, carrelage et petits travaux. Une seule équipe, devis en moins de 48 h.',
    h1: 'Rénovation intérieure<br>à Paris et en Île-de-France.',
    lead: 'Rafraîchir un appartement, remettre des bureaux en état ou refaire une pièce : les métiers nécessaires sont coordonnés par une seule entreprise.',
    items: {
      'Peinture': 'Préparation des supports puis mise en peinture des murs, plafonds et boiseries.',
      'Plaques de plâtre (placo)': 'Cloisons, doublages et plafonds en plaques de plâtre, avec les finitions.',
      'Carrelage': 'Pose ou remplacement de carrelage au sol ou au mur, après vérification du support.',
      'Petits travaux de bricolage': 'Fixations, réglages et petites réparations, regroupés en une même intervention.',
    },
    prepare: ['Les pièces concernées et leurs dimensions approximatives', 'Des photos de l’état actuel', 'Le lieu occupé ou vide pendant les travaux', 'La date souhaitée et les contraintes de l’immeuble'],
    faq: [
      ['Pouvez-vous gérer la plomberie et l’électricité pendant la rénovation ?', 'Oui. GROUPE ATC réunit six métiers, dont la plomberie, l’électricité, la maçonnerie et la menuiserie. Vous gardez un seul interlocuteur et un devis qui distingue chaque lot.'],
      ['Faut-il une autorisation pour rénover un appartement ?', 'Cela dépend des travaux. Peindre ou refaire un carrelage n’exige en général pas d’autorisation d’urbanisme, mais le règlement de copropriété peut fixer des règles, et toucher à un mur porteur ou aux parties communes demande un accord. Renseignez-vous auprès du syndic et de la mairie avant de commencer.'],
    ],
    related: ['plomberie', 'electricite', 'maconnerie'],
  },
  {
    id: 'maconnerie', file: 'maconnerie.html', name: 'Maçonnerie',
    title: 'Travaux de maçonnerie à Paris et en Île-de-France',
    description: 'Maçonnerie à Paris et en Île-de-France : murs et cloisons non porteurs, ouvertures, enduits, fissures, chapes et ragréages. Devis écrit après étude.',
    h1: 'Maçonnerie à Paris<br>et en Île-de-France.',
    lead: 'Cloison à monter ou à déposer, fissure à reprendre, sol à remettre à niveau : chaque demande est étudiée selon le support, l’accès et la structure du bâtiment.',
    items: {
      'Murs et cloisons non porteurs': 'Montage ou dépose de cloisons en briques, en blocs ou en carreaux de plâtre.',
      'Ouvertures et rebouchages': 'Création, agrandissement ou rebouchage d’une ouverture dans une paroi non porteuse.',
      'Enduits et fissures': 'Reprise d’enduits et de fissures superficielles. Une fissure qui évolue demande d’abord l’avis d’un professionnel de la structure.',
      'Chapes et ragréages': 'Mise à niveau du sol avant la pose d’un carrelage, d’un parquet ou d’un autre revêtement.',
      'Petites reprises de maçonnerie': 'Seuils, appuis, scellements et réparations localisées.',
    },
    prepare: ['L’ouvrage concerné et ce que vous souhaitez obtenir', 'Des photos d’ensemble et de détail', 'Les plans ou études déjà disponibles', 'L’accord de la copropriété, s’il est nécessaire'],
    faq: [
      ['Pouvez-vous ouvrir ou supprimer un mur ?', 'Oui pour une paroi non porteuse, après étude sur place. Si le mur est porteur, une étude de structure par un professionnel qualifié et, en copropriété, un accord préalable sont à prévoir avant tous travaux.'],
      ['Combien coûtent des travaux de maçonnerie ?', 'Le prix dépend du support, des dimensions, de l’accès et de l’évacuation des gravats. Il est fixé par un devis écrit, après étude de votre besoin.'],
    ],
    related: ['renovation', 'menuiserie'],
  },
  {
    id: 'menuiserie', file: 'menuiserie.html', name: 'Menuiserie',
    title: 'Travaux de menuiserie à Paris et en Île-de-France',
    description: 'Menuiserie à Paris et en Île-de-France : portes, fenêtres, parquets, plinthes, placards, réparations et réglages. Devis écrit après étude du besoin.',
    h1: 'Menuiserie à Paris<br>et en Île-de-France.',
    lead: 'Porte qui frotte, fenêtre à remplacer, parquet ou placard à poser : les dimensions, le matériau et l’état de l’existant déterminent la proposition.',
    items: {
      'Portes intérieures': 'Pose ou remplacement de portes, de blocs-portes et de leur quincaillerie.',
      'Fenêtres et portes-fenêtres': 'Pose ou remplacement après prise de mesures. En copropriété, l’aspect extérieur est souvent réglementé.',
      'Parquets et plinthes': 'Pose, remplacement de lames abîmées et finitions en périphérie.',
      'Placards et rangements': 'Aménagement de placards, d’étagères et de rangements adaptés à la pièce.',
      'Réparations et réglages': 'Porte qui frotte, fenêtre qui ferme mal, poignée ou charnière à remplacer.',
    },
    prepare: ['L’élément concerné et le problème constaté', 'Les dimensions approximatives', 'Des photos d’ensemble et de détail', 'Les règles de l’immeuble, si l’élément est visible de l’extérieur'],
    faq: [
      ['Vaut-il mieux réparer ou remplacer ?', 'Cela dépend de l’état de l’élément et de son usage. Après étude, nous vous indiquons ce qui est réparable et ce qu’il est préférable de remplacer, avec un devis écrit.'],
      ['Combien coûtent des travaux de menuiserie ?', 'Le prix dépend des dimensions, du matériau et de la pose. Il est fixé par un devis écrit, après étude de votre besoin.'],
    ],
    related: ['renovation', 'serrurerie'],
  },
];
export const tradePage = id => TRADE_PAGES.find(t => t.id === id);

/* Questions fréquentes : réponses tirées des engagements déjà publiés. */
export const faqs = config => ({
  home: [
    ['Dans quelles villes intervenez-vous ?', 'GROUPE ATC intervient à Paris et dans les huit départements d’Île-de-France : 75, 77, 78, 91, 92, 93, 94 et 95. Les conditions de déplacement sont précisées dans chaque devis.'],
    ['Quels travaux réalisez-vous ?', 'Six métiers : plomberie, électricité, serrurerie, rénovation intérieure, maçonnerie et menuiserie, en dépannage, en travaux ou dans le cadre d’un contrat de maintenance.'],
    ['En combien de temps reçoit-on un devis ?', 'En moins de 48 h. Le devis est gratuit et précise le périmètre avant toute intervention.'],
    ['Intervenez-vous en urgence ?', `Oui, urgences et astreinte sont assurées 6 jours sur 7. Appelez le ${config.phoneDisplay} : la disponibilité et le délai sont confirmés pendant l’appel. En cas de danger immédiat, appelez d’abord le 112.`],
    ['Travaillez-vous pour les particuliers et les professionnels ?', 'Oui. Nous intervenons dans les appartements et maisons comme dans les bureaux, commerces et locaux d’activité.'],
    ['ANELEC et GROUPE ATC, est-ce la même entreprise ?', 'Oui. GROUPE ATC est la nouvelle dénomination d’ANELEC : même société et même SIREN (933 108 607), avec une nouvelle présidence.'],
  ],
  trades: [
    ['Puis-je confier plusieurs métiers en une seule demande ?', 'Oui. Choisissez « Plusieurs métiers » dans le formulaire : une seule équipe coordonne les lots et vous gardez un seul interlocuteur.'],
    ['Quelle différence entre un dépannage, des travaux et un contrat de maintenance ?', 'Le dépannage répond à une panne. Les travaux modifient, rénovent ou installent. Le contrat de maintenance prévoit 2, 4 ou 12 visites par an pour suivre vos équipements.'],
    ['Comment se déroule une intervention ?', 'Vous décrivez le besoin, nous établissons un devis écrit, l’intervention est planifiée avec vous, puis vous recevez un compte rendu avec photos.'],
  ],
  partnership: [
    ['Qu’est-ce qu’un contrat cadre multi-sites ?', 'C’est un accord qui fixe des conditions communes pour tous vos sites, avec des tarifs dégressifs et un interlocuteur unique pour les demandes, les devis et le suivi.'],
    ['Quelles assurances et habilitations avez-vous ?', 'GROUPE ATC dispose d’une assurance décennale, d’une responsabilité civile professionnelle et d’habilitations électriques. Les attestations sont communiquées sur demande.'],
    ['Quels types de sites prenez-vous en charge ?', 'Enseignes, galeries commerciales, collectivités, bureaux et immeubles gérés, à Paris et dans toute l’Île-de-France.'],
    ['Comment démarrer un partenariat ?', 'Par une prise de contact, puis une visite de vos sites. Vous recevez ensuite un devis gratuit et, si besoin, un contrat cadre adapté à votre parc.'],
  ],
  contact: [
    ['Quelles informations donner pour obtenir un devis ?', 'Le métier concerné, la commune, une description du problème ou du projet et vos coordonnées. Les professionnels indiquent aussi le nom de l’entreprise et le SIRET.'],
    ['Le devis est-il payant ?', 'Non, le devis est gratuit et transmis en moins de 48 h.'],
    ['Que faire en cas d’urgence ?', `Cochez « Intervention urgente » dans le formulaire et appelez le ${config.phoneDisplay}. En cas de danger immédiat (odeur de gaz, fumée, risque électrique), appelez d’abord le 112.`],
  ],
});
