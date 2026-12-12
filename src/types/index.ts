import type { Timestamp } from 'firebase/firestore';

export * from './project';
export * from './portfolio';

export interface Skill {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface BlogPost {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  content: string;
  category: 'professional' | 'personal';
  techCategory?: string;
  readingTimeMinutes?: number;
  createdAt?: Timestamp | string;
}
