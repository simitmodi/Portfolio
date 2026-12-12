import type { ExperienceItem } from '@/types';

export const experienceData: ExperienceItem[] = [
  {
    id: 'iste-sal',
    organisation: 'Indian Society for Technical Education (ISTE) — SAL Institute Student Chapter',
    category: 'Leadership & Operations',
    location: 'Ahmedabad, India',
    mode: 'On-Campus / Hybrid',
    durationSummary: 'September 2023 – Present',
    roles: [
      {
        title: 'Public Relations Head',
        startDate: 'April 2025',
        endDate: 'Present',
        isCurrent: true,
        summary:
          'Leading student chapter communications, public relations strategy, volunteer coordination, and technical event operations across workshops and campus tech fests.',
      },
      {
        title: 'Public Relations Committee Member',
        startDate: 'September 2023',
        endDate: 'April 2025',
        isCurrent: false,
        summary:
          'Supported digital outreach, event coordination, participant communications, and registration workflows for chapter workshops and student activities.',
      },
    ],
    highlights: [
      'Engineered InGress (ISTE-SAL/InGress), a QR-based event ticketing and gatekeeper check-in system used for ISTE operations (~612 participant passes distributed).',
      'Coordinated digital communications, participant management, and execution across events including PRARAMBH Tech-Fest 2K25, Python Workshop, Valorant LAN, and Youth Echoes Elocution.',
      'Applied event automation workflows to reduce manual registration bottlenecks and check-in queues.',
    ],
    relatedProjectSlugs: ['ingress'],
  },
  {
    id: 'cloudthat-training',
    organisation: 'CloudThat Technologies Pvt. Ltd.',
    category: 'Skill-Based Training',
    location: 'Remote',
    mode: 'Remote — Skill-Based Summer Training',
    durationSummary: '3 July 2026 – 18 July 2026 (70 hours)',
    roles: [
      {
        title: 'Cloud Computing Trainee — Skill-Based Summer Training',
        startDate: '3 July 2026',
        endDate: '18 July 2026',
        isCurrent: false,
        summary:
          'Completed a 70-hour structured skill-based summer training program (60 hours of guided instruction + 10 hours of technical assessments) focused on Microsoft Azure fundamentals and cloud architecture.',
      },
    ],
    highlights: [
      'Studied Microsoft Azure Fundamentals (AZ-900 topics) and Azure Administrator concepts (AZ-104 topics) including compute, storage, virtual networking, and RBAC concepts.',
      'Explored Azure AI service concepts and applied them by building CampusCloud, a local Azure Portal & GTU academic AI sandbox prototype.',
      'Evaluated through 10 hours of practical technical assessments covering cloud administration and infrastructure workflows.',
    ],
    relatedProjectSlugs: ['campuscloud'],
    verificationNote:
      'Skill-based summer training program (60h learning + 10h assessment); not an industry work internship or a Microsoft certification.',
  },
];
