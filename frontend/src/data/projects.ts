import type { Project } from './types'

export const projects: readonly Project[] = [
  {
    slug: 'carbon-neutrality',
    title: 'Carbon Neutrality Dashboard',
    role: 'Solo project',
    preview: {
      src: '/previews/carbon.webp',
      alt: 'Carbon Neutrality dashboard with footprint, travel, forecast and air quality tools',
      caption: 'Static preview rendered from the dashboard source.',
    },
    liveUrl: 'https://pbl-fawn.vercel.app',
    links: [
      { label: 'View Source', url: 'https://github.com/divyamnarwal/PBL' },
    ],
    description:
      'An interactive sustainability platform that helps users measure, understand, and reduce their carbon footprint through personalized recommendations, emissions forecasting, travel planning, and air quality monitoring.',
    engineeringPoint:
      'A Python publisher sends MH-Z19 sensor readings over MQTT. A Node.js bridge stores them in MongoDB for historical analysis.',
    highlights: [
      'A sensor measures CO₂ concentration in parts per million. The travel calculator estimates emissions in kilograms of CO₂. The dashboard tracks these separately.',
      'Travel projections use distance, transport mode and trip frequency. A separate machine learning service uses historical sensor readings to predict CO₂ concentrations.',
      'Rule-based recommendations help users identify changes to their travel plans. Building-level monitoring compares readings against predefined baselines.',
    ],
    stack: [
      {
        label: 'Frontend',
        items: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'Chart.js'],
      },
      {
        label: 'Services',
        items: ['Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Vercel'],
      },
      {
        label: 'IoT & ML',
        items: ['Raspberry Pi', 'MH-Z19', 'MQTT', 'Python', 'Machine Learning'],
      },
    ],
    category: 'Full Stack Development · IoT · Machine Learning',
    caseStudy: {
      problem:
        'How much would changing a regular commute affect the next six months of emissions? A single footprint total makes it hard to compare choices or understand what a local air quality reading means.',
      approach:
        'Users estimate their personal footprint, compare trips and see how repeated journeys affect their projected emissions. The dashboard pairs these estimates with recommendations and a separate view of local air quality.',
      features: [
        'Calculate a personal carbon footprint and explore tailored reduction recommendations.',
        'Compare routes and transport modes, then project emissions over six months.',
        'Explore air quality charts, interactive CO₂ monitoring and machine learning predictions.',
        'Sign in with Firebase and use the responsive dashboard in light or dark mode.',
      ],
      architecture: [
        'A Raspberry Pi reads an MH-Z19 sensor. Python publishes measurements to an MQTT broker. The hosted demo can simulate this data stream.',
        'The Node.js bridge subscribes to the sensor topic and writes readings to MongoDB. Express serves the historical data.',
        'Chart.js visualizes trends. A separate Python prediction service uses the CO₂ history to forecast concentrations.',
      ],
      future:
        'Possible next steps include showing uncertainty ranges on forecasts and letting users save two commute scenarios for side-by-side comparison.',
    },
  },
  {
    slug: 'advent-calendar',
    category: 'Full Stack Development · REST APIs · Gamification',
    preview: {
      src: '/previews/advent.webp',
      alt: 'Campus Advent home page with mood selection, progress stats and the challenge calendar',
      caption: 'Home page before the first challenge is completed.',
    },
    liveUrl: 'https://advent-calendar-chi-five.vercel.app/',
    title: 'Advent Calendar Challenge Platform',
    role: 'Solo project',
    description:
      'A daily challenge platform where users choose a mood to unlock one of 30+ challenges, build streaks and track their progress. They can capture each completed challenge in a photo and revisit the month in a visual recap.',
    engineeringPoint:
      '10+ RESTful APIs using Spring Boot and PostgreSQL supporting concurrent user interactions.',
    caseStudy: {
      problem:
        'A streak tells you how often you showed up, but it leaves out what you did. How can a daily challenge fit your energy today and still give you something meaningful to look back on?',
      approach:
        'The calendar starts with a mood choice. Users preview a suggested challenge before committing, then record the result with a photo and a short reflection. The monthly recap brings those moments together.',
      features: [
        'Choose a mood and preview a challenge before starting it.',
        'Track daily completions and streaks on the calendar.',
        'Revisit photos in a monthly gallery or see who is active in the Pulse feed.',
        'Create time capsules and switch between English and Russian.',
      ],
      architecture: [
        'Clerk handles sign-in. The React and TypeScript frontend uses REST APIs to load the calendar and submit challenge actions.',
        'Spring Boot controllers pass requests to services that manage assignments and completions. Spring Data JPA repositories persist them in PostgreSQL.',
        'The browser compresses photos before upload. Cloudinary stores the images, and the recap page arranges them in a masonry gallery.',
      ],
      future:
        'Possible next steps include an offline draft for unfinished reflections and a downloadable photo journal for each month.',
    },
    highlights: [
      'Repeated taps on Start should not create duplicate assignments. When the same challenge is already assigned for the day, the service returns the existing assignment.',
      'Changing a suggestion must preserve completed work. The reset operation removes only challenges that are still in the assigned state.',
      'The photo workflow combines client-side compression, a monthly upload cap and Cloudinary cleanup to manage storage.',
      'Admin-only endpoints separate management actions from the daily challenge flow.',
    ],
    stack: [
      {
        label: 'Frontend',
        items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      },
      {
        label: 'Backend',
        items: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring Data JPA'],
      },
      { label: 'Services', items: ['Clerk', 'Cloudinary'] },
    ],
    links: [
      {
        label: 'Backend on GitHub',
        url: 'https://github.com/divyamnarwal/advent-calendar-backend',
      },
      {
        label: 'Frontend on GitHub',
        url: 'https://github.com/divyamnarwal/advent-calendar-frontend',
      },
    ],
  },
]
