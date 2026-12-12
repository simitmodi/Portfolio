export interface BlogIdea {
  id: number;
  title: string;
  category: string;
  status: 'Draft Concept';
}

// Unpublished article ideas kept for future writing — never auto-published.
export const unpublishedBlogIdeas: BlogIdea[] = [
  { id: 1, title: 'Building a Java Study Tracker for GATE Preparation', category: 'Desktop Engineering', status: 'Draft Concept' },
  { id: 2, title: 'Making a Modern File Server Work on a Third-Generation iPad', category: 'Computer Networks', status: 'Draft Concept' },
  { id: 3, title: 'How Stride Evolved From a Static Banking Website', category: 'Software Engineering', status: 'Draft Concept' },
  { id: 4, title: 'Designing a QR-Based Entry System for College Events', category: 'Software Engineering', status: 'Draft Concept' },
  { id: 5, title: 'What I Learned Building My First Desktop Application', category: 'Desktop Engineering', status: 'Draft Concept' },
  { id: 6, title: 'Exploring Azure AI Without an Azure Subscription', category: 'Artificial Intelligence', status: 'Draft Concept' },
  { id: 7, title: 'Why Local-First Software Interests Me', category: 'Software Engineering', status: 'Draft Concept' },
  { id: 8, title: 'Understanding the Architecture of AI Agents', category: 'Artificial Intelligence', status: 'Draft Concept' },
  { id: 9, title: 'Security Considerations When Building Local Applications', category: 'Cybersecurity', status: 'Draft Concept' },
  { id: 10, title: 'What Formula 1 Strategy Can Teach Us About Algorithms', category: 'Formula 1', status: 'Draft Concept' },
];

export const blogCategories = [
  'Artificial Intelligence',
  'Automation',
  'Desktop Engineering',
  'Cybersecurity',
  'Computer Networks',
  'Software Engineering',
  'Academic Learning',
  'Personal Projects',
  'Formula 1',
  'Aviation',
] as const;
