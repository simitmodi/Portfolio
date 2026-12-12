import { Code, Cpu, Database, GraduationCap, Palette, Trophy, Users } from 'lucide-react';
import type { Skill } from '@/types';
import { personalConfig } from './personal';
import { educationData } from './education';
import { achievementsData } from './achievements';

// Backwards-compatible config wrapper for any legacy imports (e.g. NavigationBar)
export const portfolioConfig = {
  name: personalConfig.name,
  jobTitle: personalConfig.role,
  tagline: personalConfig.tagline,
  bio: personalConfig.about.paragraphs[0],
  contact: personalConfig.contact,
  skills: [
    { name: 'Java', icon: Code },
    { name: 'Python', icon: Code },
    { name: 'Cybersecurity', icon: Database },
    { name: 'AI Workflows', icon: Cpu },
    { name: 'FastAPI / Backend', icon: Code },
    { name: 'TypeScript', icon: Palette },
  ] as Skill[],
  academics: {
    degree: `${educationData.degree} in ${educationData.major} (Minor in Cybersecurity)`,
    institution: educationData.institution,
    duration: educationData.duration,
    icon: GraduationCap,
  },
  achievements: achievementsData.map((a) => ({
    title: a.title,
    description: a.description,
    icon: Trophy,
  })),
  extracurricular: [
    {
      role: 'Public Relations Head',
      organization: 'ISTE (Indian Society for Technical Education) Student Chapter',
      description:
        'Leading chapter communications, technical event operations, and the InGress QR entry system.',
      icon: Users,
    },
  ],
};
