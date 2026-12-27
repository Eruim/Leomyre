export type Locale = 'fr' | 'en'

export const locales: Locale[] = ['fr', 'en']

/* Informations factuelles communes aux deux langues. */
export const identity = {
  firstName: 'Sambatriniaina',
  lastName: 'Randrianomenjanahary',
  displayName: 'Léomyre',
  initials: 'LR',
  email: 'ghleomyre@gmail.com',
  phoneDisplay: '038 58 078 10',
  phoneHref: 'tel:+261385807810',
  address: 'Lot 14 II, Imerinafivoany, Antananarivo',
  cvHref: '/cv-leomyre-randrianomenjanahary.pdf',
  /* Pour afficher une photo : la déposer dans public/ puis mettre son chemin ici, ex. '/photo.jpg'. */
  photo: null as string | null,
}

export type SocialNetwork = 'github' | 'linkedin'

export type SocialLink = {
  network: SocialNetwork
  label: string
  href: string
}

/* Renseigner ici les profils GitHub / LinkedIn pour les afficher dans le portfolio. */
export const socials: SocialLink[] = [
  { network: 'github', label: 'GitHub', href: 'https://github.com/Eruim' },
]

const fr = {
  role: 'Développeur Full Stack',
  skipLink: 'Aller au contenu',
  externalSr: ' (nouvel onglet)',
  meta: {
    title: 'Léomyre Randrianomenjanahary — Développeur Full Stack à Antananarivo',
    description:
      'Portfolio de Sambatriniaina Léomyre Randrianomenjanahary, développeur full stack à Antananarivo : React, Next.js, TypeScript, Python, Django, API REST et bases de données.',
    keywords: [
      'développeur full stack',
      'Antananarivo',
      'Madagascar',
      'React',
      'Next.js',
      'TypeScript',
      'Python',
      'Django',
      'API REST',
      'portfolio',
    ],
    siteName: 'Léomyre — Développeur Full Stack',
    ogLocale: 'fr_FR',
    ogDescription:
      'Développement d’applications web complètes : interfaces React et Next.js, API Python et Django, bases de données relationnelles.',
  },
  header: {
    homeAria: 'Léomyre — retour en haut de page',
    primaryNavAria: 'Navigation principale',
    mobileNavAria: 'Navigation mobile',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    contactCta: 'Me contacter',
    items: [
      { href: '#profil', label: 'Profil' },
      { href: '#parcours', label: 'Parcours' },
      { href: '#competences', label: 'Compétences' },
      { href: '#contact', label: 'Contact' },
    ],
    langSwitch: {
      code: 'EN',
      lang: 'en',
      href: '/en',
      aria: 'Passer à la version anglaise',
    },
  },
  hero: {
    locationKicker: 'Basé à Antananarivo, Madagascar',
    titleTop: 'Développeur',
    titleBottom: 'Full Stack',
    intro:
      'Je conçois et développe des applications web complètes : analyse du besoin, API et bases de données côté serveur, interfaces réactives côté navigateur, puis maintenance et optimisation dans le temps.',
    ctaProject: 'Discutons de votre projet',
    ctaCv: 'Voir mon CV',
    ctaCvSr: ' (PDF, nouvel onglet)',
    stats: [
      { label: 'Expériences', value: '2 postes' },
      { label: 'Diplôme', value: 'Licence, 2025' },
      { label: 'Stack', value: 'React · Python' },
    ],
    stackCaption: 'La pile',
    stackLayers: 'Interface · API · Données · Socle',
    badge: 'Ouvert aux échanges',
    stackAria:
      'Sculpture 3D : quatre plaques superposées, de l’encre au cobalt, évoquant les couches d’une application web — interface, API, données et socle technique.',
    dragHint: 'Glissez pour pivoter',
    sceneFallback:
      'Votre navigateur n’affiche pas la 3D. Les compétences et le parcours restent lisibles ci-dessous.',
  },
  marquee: [
    'TypeScript',
    'React',
    'Next.js',
    'Python',
    'Django',
    'API REST',
    'PostgreSQL',
    'MySQL',
    'SQLite',
    'Git',
    'GitHub',
    'Agile',
  ],
  profil: {
    label: 'Profil',
    title: 'Du besoin métier à la mise en production.',
    paragraphs: [
      'Je suis développeur full stack, passionné par la conception et le développement d’applications web performantes. Mon travail commence par comprendre le besoin métier, puis se poursuit par la construction de solutions robustes, côté front-end comme back-end.',
      'J’accorde une attention particulière à la qualité du code, à la stabilité des systèmes et à l’amélioration continue : diagnostiquer, corriger, optimiser. Rigoureux et autonome, je m’intègre facilement dans une équipe et partage volontiers ce que j’apprends.',
    ],
    asideAria: 'Repères',
    asideLabel: 'Repères',
    identityMeta: 'Développeur Full Stack — Antananarivo',
    photoAlt: 'Portrait de Léomyre Randrianomenjanahary',
    facts: [
      { label: 'Localisation', value: 'Antananarivo, Madagascar' },
      { label: 'Formation', value: 'Licence informatique — E.S.M.I.A, 2025' },
      { label: 'Spécialités', value: 'Applications web, API REST, bases de données' },
    ],
    emailLabel: 'E-mail',
    socialsLabel: 'Réseaux',
    beyondTitle: 'Hors code',
    interests: [
      {
        title: 'Nouvelles technologies',
        text: 'Veiller sur les langages, les outils et les usages du web : ce qui change vraiment la façon de construire une application.',
      },
      {
        title: 'Manhwa',
        text: 'Le découpage, le rythme et la composition des planches : une école de mise en page qui nourrit aussi mes interfaces.',
      },
      {
        title: 'Jeux',
        text: 'Interactivité, lisibilité, retour immédiat à l’action : des réflexes utiles pour penser l’ergonomie d’un produit.',
      },
    ],
  },
  parcours: {
    label: 'Parcours',
    title: 'Expériences & formation',
    description:
      'Deux missions qui m’ont appris à livrer, maintenir et faire évoluer des applications web, en lien direct avec les utilisateurs.',
    experiencesLabel: 'Expériences',
    educationLabel: 'Formation',
    experiences: [
      {
        role: 'Développeur Full Stack',
        company: 'Evolux',
        period: 'Janvier 2025 — Mai 2025',
        missions: [
          'Analyse des besoins fonctionnels et techniques.',
          'Développement et maintenance d’applications web.',
          'Conception et intégration d’API REST.',
          'Correction de bugs et amélioration des performances.',
          'Conception de nouvelles fonctionnalités.',
          'Gestion et optimisation des bases de données.',
        ],
      },
      {
        role: 'Maintenance de site web',
        company: 'Ratsimandrava — SEDI',
        period: 'Mars 2024 — Mai 2024',
        missions: [
          'Maintenance et mise à jour des applications web.',
          'Diagnostic et résolution des incidents techniques.',
          'Suivi des performances et amélioration de la stabilité des systèmes.',
          'Assistance aux utilisateurs et correction des anomalies.',
          'Participation aux tests et à la validation des correctifs.',
        ],
      },
    ],
    education: [
      {
        year: '2025',
        degree: 'Licence',
        field: 'Informatique, risques et décisions',
        school: 'E.S.M.I.A — Antananarivo, Mahamasina',
      },
      {
        year: '2022',
        degree: 'Baccalauréat',
        field: '',
        school: 'ESCAT',
      },
    ],
  },
  competences: {
    label: 'Compétences',
    title: 'Une stack pensée pour livrer de bout en bout.',
    description:
      'De la maquette à la base de données, avec les outils et la méthode qui vont avec.',
    groups: [
      {
        title: 'Front-end',
        items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
      },
      {
        title: 'Back-end',
        items: ['Python', 'Django', 'API REST'],
      },
      {
        title: 'Bases de données',
        items: ['PostgreSQL', 'MySQL', 'SQLite'],
      },
      {
        title: 'Outils & méthodes',
        items: [
          'Git',
          'GitHub',
          'Méthodologie Agile',
          'Optimisation des performances',
          'Analyse et résolution de bugs',
          'Travail en équipe',
        ],
      },
    ],
  },
  contact: {
    label: 'Contact',
    title: 'Parlons de votre projet.',
    description:
      'Une application à construire, un site à maintenir, une équipe à rejoindre ? Décrivez-moi le contexte en quelques lignes : je reviens vers vous par e-mail avec des questions concrètes.',
    emailLabel: 'E-mail',
    copy: {
      idle: 'Copier l’adresse',
      copied: 'Adresse copiée',
      error: 'Copie impossible : sélectionnez l’adresse e-mail ci-dessus.',
    },
    phoneLabel: 'Téléphone',
    locationLabel: 'Localisation',
    locationValue: 'Antananarivo, Madagascar',
    cvLabel: 'Curriculum vitæ',
    cvDownload: 'Télécharger le CV',
    cvFormat: '(PDF)',
    socialsLabel: 'Réseaux',
    form: {
      title: 'Écrivez-moi',
      hint: 'Un projet, une question, une opportunité ? Remplissez les champs ci-dessous : votre messagerie s’ouvrira avec le message prêt à envoyer.',
      name: 'Votre nom',
      email: 'Votre e-mail',
      message: 'Votre message',
      namePlaceholder: 'Prénom et nom',
      emailPlaceholder: 'vous@exemple.com',
      messagePlaceholder: 'Le contexte, les objectifs, les délais souhaités…',
      submit: 'Préparer l’e-mail',
      status: 'Ouverture de votre messagerie…',
      note: 'Le message s’ouvre dans votre application de messagerie : relisez-le puis envoyez-le. Rien n’est transmis depuis ce site.',
      subjectPrefix: 'Contact portfolio —',
    },
  },
  footer: {
    built: 'Conçu et codé à Antananarivo.',
    backToTop: 'Haut de page',
  },
}

export type Dictionary = typeof fr

const en: Dictionary = {
  role: 'Full Stack Developer',
  skipLink: 'Skip to content',
  externalSr: ' (new tab)',
  meta: {
    title: 'Léomyre Randrianomenjanahary — Full Stack Developer in Antananarivo',
    description:
      'Portfolio of Sambatriniaina Léomyre Randrianomenjanahary, full stack developer in Antananarivo: React, Next.js, TypeScript, Python, Django, REST APIs and databases.',
    keywords: [
      'full stack developer',
      'Antananarivo',
      'Madagascar',
      'React',
      'Next.js',
      'TypeScript',
      'Python',
      'Django',
      'REST API',
      'portfolio',
    ],
    siteName: 'Léomyre — Full Stack Developer',
    ogLocale: 'en_US',
    ogDescription:
      'End-to-end web application development: React and Next.js interfaces, Python and Django APIs, relational databases.',
  },
  header: {
    homeAria: 'Léomyre — back to top',
    primaryNavAria: 'Main navigation',
    mobileNavAria: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    contactCta: 'Get in touch',
    items: [
      { href: '#profil', label: 'About' },
      { href: '#parcours', label: 'Experience' },
      { href: '#competences', label: 'Skills' },
      { href: '#contact', label: 'Contact' },
    ],
    langSwitch: {
      code: 'FR',
      lang: 'fr',
      href: '/',
      aria: 'Switch to the French version',
    },
  },
  hero: {
    locationKicker: 'Based in Antananarivo, Madagascar',
    titleTop: 'Full Stack',
    titleBottom: 'Developer',
    intro:
      'I design and build complete web applications: understanding the need, building the server-side API and databases, crafting responsive browser interfaces, then maintaining and improving them over time.',
    ctaProject: 'Let’s talk about your project',
    ctaCv: 'View my CV',
    ctaCvSr: ' (PDF, opens in a new tab)',
    stats: [
      { label: 'Experience', value: '2 roles' },
      { label: 'Degree', value: 'Bachelor’s, 2025' },
      { label: 'Stack', value: 'React · Python' },
    ],
    stackCaption: 'The stack',
    stackLayers: 'Interface · API · Data · Foundation',
    badge: 'Open to opportunities',
    stackAria:
      '3D sculpture: four stacked slabs, from ink to cobalt, evoking the layers of a web application — interface, API, data and technical foundation.',
    dragHint: 'Drag to rotate',
    sceneFallback:
      'Your browser can’t display 3D. Skills and experience remain readable below.',
  },
  marquee: [
    'TypeScript',
    'React',
    'Next.js',
    'Python',
    'Django',
    'REST API',
    'PostgreSQL',
    'MySQL',
    'SQLite',
    'Git',
    'GitHub',
    'Agile',
  ],
  profil: {
    label: 'About',
    title: 'From business need to production.',
    paragraphs: [
      'I am a full stack developer, passionate about designing and building high-performance web applications. My work starts with understanding the business need, then continues with building robust solutions, on the front end as well as the back end.',
      'I pay close attention to code quality, system stability and continuous improvement: diagnose, fix, optimise. Rigorous and self-directed, I integrate easily into a team and gladly share what I learn.',
    ],
    asideAria: 'Key facts',
    asideLabel: 'At a glance',
    identityMeta: 'Full Stack Developer — Antananarivo',
    photoAlt: 'Portrait of Léomyre Randrianomenjanahary',
    facts: [
      { label: 'Location', value: 'Antananarivo, Madagascar' },
      { label: 'Education', value: 'Bachelor’s in Computer Science — E.S.M.I.A, 2025' },
      { label: 'Specialties', value: 'Web applications, REST APIs, databases' },
    ],
    emailLabel: 'Email',
    socialsLabel: 'Social',
    beyondTitle: 'Beyond code',
    interests: [
      {
        title: 'Emerging technologies',
        text: 'Keeping an eye on the languages, tools and practices of the web: what genuinely changes how an application is built.',
      },
      {
        title: 'Manhwa',
        text: 'Panel layout, pacing and composition: a school of page design that also feeds my interfaces.',
      },
      {
        title: 'Games',
        text: 'Interactivity, legibility, immediate feedback: useful instincts for thinking through how a product feels.',
      },
    ],
  },
  parcours: {
    label: 'Experience',
    title: 'Experience & education',
    description:
      'Two roles that taught me to ship, maintain and evolve web applications, working directly with users.',
    experiencesLabel: 'Experience',
    educationLabel: 'Education',
    experiences: [
      {
        role: 'Full Stack Developer',
        company: 'Evolux',
        period: 'January 2025 — May 2025',
        missions: [
          'Analyse functional and technical requirements.',
          'Develop and maintain web applications.',
          'Design and integrate REST APIs.',
          'Fix bugs and improve performance.',
          'Design new features.',
          'Manage and optimise databases.',
        ],
      },
      {
        role: 'Website maintenance',
        company: 'Ratsimandrava — SEDI',
        period: 'March 2024 — May 2024',
        missions: [
          'Maintain and update web applications.',
          'Diagnose and resolve technical incidents.',
          'Monitor performance and improve system stability.',
          'Assist users and fix reported issues.',
          'Take part in testing and validating fixes.',
        ],
      },
    ],
    education: [
      {
        year: '2025',
        degree: 'Bachelor’s degree',
        field: 'Computer Science, Risks and Decisions',
        school: 'E.S.M.I.A — Antananarivo, Mahamasina',
      },
      {
        year: '2022',
        degree: 'Baccalaureate',
        field: '',
        school: 'ESCAT',
      },
    ],
  },
  competences: {
    label: 'Skills',
    title: 'A stack built to deliver end to end.',
    description: 'From interface to database, with the tools and methods that go with them.',
    groups: [
      {
        title: 'Front-end',
        items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
      },
      {
        title: 'Back-end',
        items: ['Python', 'Django', 'REST API'],
      },
      {
        title: 'Databases',
        items: ['PostgreSQL', 'MySQL', 'SQLite'],
      },
      {
        title: 'Tools & methods',
        items: [
          'Git',
          'GitHub',
          'Agile methodology',
          'Performance optimisation',
          'Bug analysis & resolution',
          'Teamwork',
        ],
      },
    ],
  },
  contact: {
    label: 'Contact',
    title: 'Let’s talk about your project.',
    description:
      'An application to build, a site to maintain, a team to join? Tell me about the context in a few lines: I’ll reply by email with concrete questions.',
    emailLabel: 'Email',
    copy: {
      idle: 'Copy address',
      copied: 'Address copied',
      error: 'Copy failed: select the email address above.',
    },
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    locationValue: 'Antananarivo, Madagascar',
    cvLabel: 'Resume',
    cvDownload: 'Download resume',
    cvFormat: '(PDF)',
    socialsLabel: 'Social',
    form: {
      title: 'Write to me',
      hint: 'A project, a question, an opportunity? Fill in the fields below: your mail app will open with the message ready to send.',
      name: 'Your name',
      email: 'Your email',
      message: 'Your message',
      namePlaceholder: 'First and last name',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'Context, goals, preferred timeline…',
      submit: 'Compose the email',
      status: 'Opening your mail app…',
      note: 'The message opens in your mail app: review it, then send it. Nothing is submitted from this site.',
      subjectPrefix: 'Portfolio enquiry —',
    },
  },
  footer: {
    built: 'Designed and built in Antananarivo.',
    backToTop: 'Back to top',
  },
}

export const dictionaries: Record<Locale, Dictionary> = { fr, en }
