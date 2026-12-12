export const personalConfig = {
  name: 'Simit Modi',
  shortName: 'Simit',
  role: 'Software Engineer',
  headlineSubline: 'AI Workflows · Desktop Applications · Cybersecurity',
  tagline:
    "I'm a Computer Engineering student pursuing a minor in Cybersecurity. I build desktop applications, automation tools and intelligent software, with a growing interest in how AI interacts with operating systems, networks and security.",
  supportingLine:
    'Exploring the intersection of artificial intelligence, software engineering and cybersecurity.',
  location: {
    city: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    shortLabel: 'Ahmedabad, India',
    headerLabel: 'Ahmedabad, Gujarat, IN',
    timezone: 'Asia/Kolkata',
    latitude: 23.03,
    longitude: 72.58,
  },
  academicBadge: {
    degreeShort: 'Computer Engineering',
    classYear: 'Class of 2027',
    minor: 'Minor in Cybersecurity',
    cgpa: '8.11/10',
  },
  availability: {
    enabled: true,
    status: 'Open to Internships & Engineering Roles (2027 Grad)',
  },
  resume: {
    viewUrl:
      'https://1drv.ms/w/c/edcf171ff47652aa/EapSdvQfF88ggO2PCgAAAAABFWPewLA9-Cctwp-2KCuCqQ?e=99wL1N',
    // Set to '/resume/Simit_Modi_Resume.pdf' once a verified PDF is added under public/resume/
    downloadPdfPath: null as string | null,
  },
  contact: {
    email: 'simitbmodi@gmail.com',
    linkedin: 'https://www.linkedin.com/in/simitmodi/',
    github: 'https://github.com/simitmodi',
    instagram: 'https://www.instagram.com/simit.io/',
    portfolioRepo: 'https://github.com/simitmodi/Portfolio',
  },
  site: {
    domain: 'https://www.simitmodi.dev',
    title: 'Simit Modi | Software Engineer — AI, Desktop & Cybersecurity',
    description:
      'Simit Modi is a Computer Engineering student pursuing a minor in Cybersecurity, interested in AI workflows, desktop software, intelligent automation and secure application development.',
  },
  about: {
    paragraphs: [
      "I'm Simit, a Computer Engineering student from Ahmedabad, India, pursuing a minor in Cybersecurity and graduating in 2027.",
      "I enjoy understanding how software works beneath the interface. I'm particularly interested in applications that interact with operating systems, networks, local data and artificial intelligence.",
      'Most of my projects begin with something I personally want to improve. Preparing for competitive examinations led me to build a Java desktop study tracker. Accessing files across older hardware led me to engineer a local-network file server.',
      "I'm focused on intelligent automation, AI agents, desktop applications and the security challenges that come with connecting these technologies — from role-based access control to privacy-conscious local processing.",
      'Alongside engineering, I serve as Public Relations Head at the ISTE Student Chapter (SAL Institute), coordinating technical events and building QR-based registration and entry software.',
      'My long-term goal is to build software that is intelligent, efficient, secure and genuinely useful.',
    ],
    interests: [
      { label: 'Formula 1', note: 'Race strategy & telemetry' },
      { label: 'Aviation', note: 'Aerodynamics & flight systems' },
      { label: 'Horology', note: 'Mechanical watchmaking' },
      { label: 'Music', note: 'Listening & focus playlists' },
      { label: 'Technology', note: 'Systems & local-first software' },
    ],
  },
} as const;
