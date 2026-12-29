/**
 * Edit projects here. No component code needs to change.
 *
 * name          Project name.
 * active        Optional. true shows a "Current project" chip.
 * description   One or two sentences.
 * technologies  Tags, for example ['React Native', 'TypeScript'].
 * screenshot    Put the image in public/projects/ and use '/projects/sela.webp'.
 *               Landscape images, 1280 x 800, fit best.
 * features      Optional. Web features shown as image tiles below the project.
 * engineering   Optional. Short notes shown under the features.
 * links         Optional full URLs. A link shows only when it is filled in.
 */
const noLinks = { live: '', playStore: '', appStore: '' }

export const projects = [
  {
    name: 'Hindu Calendar',
    active: true,
    description:
      'A Hindu calendar and panchang on Android, iOS and the web. I mainly build features, UI and SEO for the Next.js website, with some React Native feature work.',
    technologies: [
      'Next.js',
      'React',
      'React Native',
      'TypeScript',
      'JavaScript',
      'Redux Toolkit',
      'Context API',
      'REST APIs',
      'Firebase',
      'Push Notifications',
      'Camera',
      'SEO',
    ],
    screenshot: '/projects/hindu-calendar.webp',
    links: {
      live: 'https://www.hinducalendar.today/',
      playStore: 'https://play.google.com/store/apps/details?id=com.hinducalendar.android',
      appStore: 'https://apps.apple.com/us/app/hindu-calendar-panchang/id1187338109',
    },
    features: [
      {
        name: 'Bhakti Player',
        description:
          'A temple in the browser. Choose a deity, play aarti, chalisa and stotra, and offer flowers, a bell or a diya.',
        image: '/projects/hindu-calendar-bhakti-player.webp',
        url: 'https://www.hinducalendar.today/bhakti-player',
      },
      {
        name: '12 Jyotirlinga Darshan',
        description:
          'Virtual darshan of all twelve Jyotirlingas, with puja steps, offerings, a jap mala and an audio player.',
        image: '/projects/hindu-calendar-jyotirlinga-darshan.webp',
        url: 'https://www.hinducalendar.today/jyotirlinga-darshan/vaidyanath',
      },
      {
        name: 'Live Darshan',
        description:
          'Daily darshan photos from temples such as Kashi Vishwanath and Somnath, with the latest updates marked live.',
        image: '/projects/hindu-calendar-live-darshan.webp',
        url: 'https://www.hinducalendar.today/live-darshan',
      },
      {
        name: 'Kundli and birth chart',
        description:
          'Interactive charts in North, South, East and West styles, with divisional charts, dashas and strength calculations.',
        image: '/projects/hindu-calendar-kundli.webp',
        url: 'https://www.hinducalendar.today/jyotisha/kundali/kundali',
      },
      {
        name: 'Nepali Patro',
        description:
          'A Bikram Sambat calendar with daily tithi, festivals, moon phase, and sunrise and sunset times.',
        image: '/projects/hindu-calendar-nepali-patro.webp',
        url: 'https://www.hinducalendar.today/calendar/nepali-patro',
      },
      {
        name: 'Dwadasha Jyotirlinga guide',
        description:
          'An illustrated guide to the twelve shrines of Shiva, with a card for each temple and its location.',
        image: '/projects/hindu-calendar-dwadasha-jyotirlinga.webp',
        url: 'https://www.hinducalendar.today/hindu-gods/trimurti/lord-shiva/dwadasha-jyotirlinga/dwadasha-jyotirlinga',
      },
    ],
    engineering: [
      {
        title: 'Technical SEO',
        detail: 'Page titles, canonical URLs and structured data for search engines.',
      },
      {
        title: 'Multi-language site',
        detail: 'Eight languages, with tags that point search engines to the right one.',
      },
      {
        title: 'Responsive UI',
        detail: 'Reusable Next.js components for phones, tablets and desktops.',
      },
      {
        title: 'Speed optimization',
        detail: 'Loading speed improvements across the website.',
      },
    ],
  },
  {
    name: 'Sela',
    description:
      'A marketplace app where people photograph a product, list it publicly and sell it through a complete selling flow.',
    technologies: [
      'React Native',
      'TypeScript',
      'JavaScript',
      'Redux Saga',
      'Context API',
      'REST APIs',
      'Firebase',
      'Push Notifications',
      'Google Maps',
      'Camera & Gallery',
    ],
    screenshot: '/projects/sela.webp',
    links: {
      ...noLinks,
      playStore: 'https://play.google.com/store/apps/details?id=com.sela.mobile',
    },
  },
  {
    name: 'Little Birdie',
    description:
      'A deal-finding app that looks for the cheapest price on a product, whether people select it in the app or paste its link.',
    technologies: [
      'React Native',
      'React',
      'TypeScript',
      'JavaScript',
      'Redux Saga',
      'Context API',
      'REST APIs',
      'Firebase',
      'Push Notifications',
    ],
    screenshot: '',
    links: { ...noLinks },
  },
  {
    name: 'Bansira Consumer',
    description: 'A French financial app for banking transactions.',
    technologies: [
      'React Native',
      'TypeScript',
      'JavaScript',
      'GraphQL',
      'Redux Toolkit',
      'Push Notifications',
    ],
    screenshot: '',
    links: { ...noLinks },
  },
  {
    name: 'Unifund',
    description:
      'A fundraising app with separate student and donor accounts. Students raise funding campaigns, and donors support them.',
    technologies: [
      'React Native',
      'React',
      'TypeScript',
      'JavaScript',
      'Redux Toolkit',
      'Context API',
      'REST APIs',
      'Push Notifications',
      'Camera & Gallery',
    ],
    screenshot: '',
    links: { ...noLinks },
  },
  {
    name: 'Northway Golf',
    description:
      'An advanced golf tracking app. Players mark each shot on a Google Maps view of the course and manage their game statistics.',
    technologies: [
      'React Native',
      'TypeScript',
      'JavaScript',
      'Redux Toolkit',
      'Context API',
      'REST APIs',
      'Push Notifications',
      'Google Maps',
    ],
    screenshot: '/projects/northway-golf.webp',
    links: { ...noLinks, live: 'https://www.northway-tech.com/' },
  },
  {
    name: 'Voice AI SDK',
    description:
      "A voice concierge SDK that lets people ask, navigate and act in an app by speaking. I built its React Native npm package and the CLI that finds an app's routes in its codebase. In development for a client.",
    technologies: ['JavaScript', 'TypeScript', 'React Native', 'CLI', 'npm Package'],
    screenshot: '',
    links: { ...noLinks },
  },
  {
    name: 'B1 Church',
    description:
      'A church platform for creating groups, scheduling prayers and activities, and planning music and services. I work on the PWA and admin panel, with occasional basic API changes.',
    technologies: [
      'React Native',
      'React',
      'TypeScript',
      'JavaScript',
      'Context API',
      'REST APIs',
      'Push Notifications',
      'PWA',
    ],
    screenshot: '/projects/b1-church.webp',
    links: { ...noLinks, live: 'https://b1.church/' },
  },
  {
    name: 'Phiny',
    description:
      'An AI career preparation platform for students in India, with mock interviews, resume tools and placement guides. I worked on the React UI, animations and performance, and used Redux and APIs to manage data such as interview rounds.',
    technologies: [
      'React',
      'Tailwind CSS',
      'Redux',
      'API Integration',
      'Animations',
      'Performance',
    ],
    screenshot: '/projects/phiny.webp',
    links: { ...noLinks, live: 'https://phiny.ai/' },
  },
]
