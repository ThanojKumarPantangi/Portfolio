export const projects = [
  {
    id: 'smart-q',
    name: 'Smart-Q',
    subtitle: 'Hospital Queue Management System',
    category: 'Healthcare Tech • Real-Time Platform',
    description:
      'A real-time hospital queue management platform designed to streamline patient appointments and improve hospital workflows.',
    accentColor: '#06B6D4',
    accentGradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    borderGlow: 'hover:border-cyan-400/50',
    badgeClass: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Redis'],
    features: [
      'Patient, Doctor, and Admin role-based access control',
      'Real-time queue updates powered by Socket.IO',
      'Priority-based patient scheduling engine',
      'JWT & refresh token rotation with trusted device management',
      'OTP verification & multi-factor authentication (MFA)',
      'Structured backend API architecture with Redis support',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/ThanojKumarPantangi/Smart-Q-Hospital-Queue-Management',
        type: 'github',
      },
      {
        label: 'Live Website',
        url: 'https://smart-q.app',
        type: 'live',
      },
    ],
    previewType: 'smartq',
  },
  {
    id: 'melodify',
    name: 'Melodify',
    subtitle: 'Music Streaming Platform',
    category: 'Mobile & Microservices Ecosystem',
    description:
      'A modern music streaming ecosystem combining a native Android application, web interface, and a modular microservices backend.',
    accentColor: '#8B5CF6',
    accentGradient: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
    borderGlow: 'hover:border-violet-400/50',
    badgeClass: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30',
    tech: ['Kotlin', 'Android', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Docker', 'Kubernetes'],
    features: [
      'Native Android music application with local playback & audio caching',
      'Music discovery, streaming integration, playlists & recently played tracking',
      'Modular microservices backend with independent domain services',
      'Distinct repositories for Android app, web app, and backend services',
    ],
    links: [
      {
        label: 'Android App',
        url: 'https://github.com/ThanojKumarPantangi/MelodifyMobile',
        type: 'github',
      },
      {
        label: 'Web App',
        url: 'https://github.com/ThanojKumarPantangi/Melodify',
        type: 'github',
      },
      {
        label: 'Microservice Backend',
        url: 'https://github.com/ThanojKumarPantangi/MicroserviceBackend',
        type: 'github',
      },
    ],
    previewType: 'melodify',
  },
  {
    id: 'bulk-buy',
    name: 'Bulk Buy',
    subtitle: 'Collaborative Purchasing Platform',
    category: 'Marketplace • Group Commerce',
    description:
      'A collaborative bulk-purchasing platform designed to help street-food vendors coordinate purchases and benefit from group buying.',
    accentColor: '#F59E0B',
    accentGradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    borderGlow: 'hover:border-amber-400/50',
    badgeClass: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
    tech: ['React', 'TypeScript', 'Firebase', 'Firestore'],
    features: [
      'Group purchasing coordination for street-food vendors',
      'Shared bulk order pooling to lower unit ingredient costs',
      'Real-time order and inventory sync via Cloud Firestore',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/ThanojKumarPantangi/Bulk-Buy',
        type: 'github',
      },
      {
        label: 'Live Website',
        url: 'https://bulkbuy.netlify.app/',
        type: 'live',
      },
    ],
    previewType: 'bulkbuy',
  },
  {
    id: 'snackstack',
    name: 'SnackStack',
    subtitle: 'Recipe Discovery Platform',
    category: 'Consumer Web • Culinary Platform',
    description:
      'A web-based recipe cooking platform for discovering, saving, and managing homemade recipes, paired with a dedicated Node.js email backend.',
    accentColor: '#F43F5E',
    accentGradient: 'from-rose-500/20 via-pink-500/10 to-transparent',
    borderGlow: 'hover:border-rose-400/50',
    badgeClass: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Node.js', 'Express', 'Nodemailer'],
    features: [
      'Discover, browse, save, and organize homemade recipes',
      'Dedicated Node.js + Express backend for contact & API routes',
      'Automated email handling via Nodemailer and Gmail SMTP',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/ThanojKumarPantangi/SnackStack',
        type: 'github',
      },
      {
        label: 'Live Website',
        url: 'https://snack-stack-coral.vercel.app',
        type: 'live',
      },
    ],
    previewType: 'snackstack',
  },
];

