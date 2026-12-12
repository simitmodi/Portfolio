import type { EngineeringFocusDomain } from '@/types';

export const engineeringFocusDomains: EngineeringFocusDomain[] = [
  {
    id: 'ai-automation',
    number: '01',
    title: 'Artificial Intelligence & Automation',
    iconName: 'cpu',
    description:
      'Exploring how language models, intelligent agents and automated workflows can reduce repetitive work and improve everyday software experiences.',
    interests: [
      'AI workflow automation',
      'Agentic AI',
      'Large language models',
      'AI orchestration',
      'Multi-agent systems',
      'Intelligent assistants',
      'Applied machine learning',
      'Local AI applications',
    ],
    verifiedTechnologies: ['OpenRouter API', 'Google Genkit', 'Python', 'Pandas / NumPy', 'OpenCV'],
    relatedProjectSlugs: ['timelogger', 'campuscloud', 'imageextractor', 'pds-project', 'stride'],
  },
  {
    id: 'desktop-systems',
    number: '02',
    title: 'Desktop & Systems Engineering',
    iconName: 'monitor',
    description:
      'Building applications that interact with local data, operating systems, background processes and connected devices.',
    interests: [
      'Desktop applications',
      'Local-first software',
      'Background services',
      'File management',
      'Operating system integration',
      'Networking',
      'Asynchronous processing',
      'Software reliability',
    ],
    verifiedTechnologies: ['Java Swing', 'Python FastAPI', 'HTTP 206 Streaming', 'Win32 / C#', 'SQLite'],
    relatedProjectSlugs: ['timelogger', 'transfiles', 'todolist'],
  },
  {
    id: 'cybersecurity',
    number: '03',
    title: 'Cybersecurity',
    iconName: 'shield',
    description:
      'Studying how secure architecture, access control and privacy-conscious engineering can make software more reliable and trustworthy.',
    interests: [
      'Application security',
      'Network security',
      'Database security',
      'Authentication',
      'Authorisation',
      'Cryptography',
      'Privacy engineering',
      'Secure software development',
      'AI application security',
    ],
    verifiedTechnologies: [
      'Firestore RBAC Rules',
      'Salted SHA-256 Auth',
      'bcryptjs',
      'Path Traversal Guards',
    ],
    relatedProjectSlugs: ['complaint-platform', 'ingress', 'transfiles', 'stride'],
    academicNote:
      'Pursuing an academic Minor Degree in Cybersecurity alongside Computer Engineering, applying access control and privacy engineering principles across projects.',
  },
];
