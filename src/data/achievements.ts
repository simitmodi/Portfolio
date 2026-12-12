import type { AchievementItem } from '@/types';

export const achievementsData: AchievementItem[] = [
  {
    id: 'stride-institute-2nd',
    title: '2nd Prize (Institute Level) — Stride',
    type: 'Competition',
    issuer: 'SAL Institute of Technology and Engineering Research',
    scope: 'Whole Institute',
    date: '2026',
    description:
      'Awarded 2nd prize across the entire institute for architecting and leading the development of Stride, a role-based banking appointment scheduling and document guidance platform.',
    skills: ['Software Architecture', 'Role-Based Workflows', 'Next.js', 'Firebase'],
    relatedProjectSlug: 'stride',
  },
  {
    id: 'sih-2024',
    title: 'Smart India Hackathon (SIH) 2024 — Project Participation',
    type: 'Hackathon',
    issuer: 'Smart India Hackathon 2024',
    scope: 'Hackathon Submission',
    date: '2024',
    description:
      'Collaborated on a data-driven agricultural fertilizer optimization solution combining farm field parameters, crop requirements, and weather data to recommend balanced nutrient schedules.',
    skills: ['Problem Solving', 'Data Analysis', 'Applied AI Concepts', 'Team Collaboration'],
  },
  {
    id: 'iste-ingress-operations',
    title: 'ISTE Technical Event Automation & PR Leadership',
    type: 'Leadership',
    issuer: 'ISTE Student Chapter, SAL Institute',
    scope: 'Campus Technical Operations',
    date: '2025 – Present',
    description:
      'Built and deployed the InGress QR pass and gatekeeper verification system for ISTE events (~612 participant passes distributed) while serving as Public Relations Head.',
    skills: ['QR Verification', 'Firestore RBAC', 'Event Operations', 'Leadership'],
    relatedProjectSlug: 'ingress',
  },
];
