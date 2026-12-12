import type { EducationInfo } from '@/types';

export const educationData: EducationInfo = {
  degree: 'Bachelor of Engineering (B.E.)',
  major: 'Computer Engineering',
  minorDegree: 'Minor Degree in Cybersecurity',
  institution: 'SAL Institute of Technology and Engineering Research',
  university: 'Gujarat Technological University (GTU)',
  location: 'Ahmedabad, Gujarat, India',
  duration: '2023 – 2027',
  expectedGraduation: 'May 2027',
  cgpa: '8.11 / 10',
  minorHighlight:
    'Specializing in Information Security, Database Security, Access Control, Cryptography Fundamentals, and Secure Software Engineering alongside core Computer Engineering coursework.',
  courseworkGroups: [
    {
      id: 'cs-core',
      title: 'Computer Science',
      courses: [
        'Data Structures',
        'Design and Analysis of Algorithms',
        'Object-Oriented Programming',
        'Operating Systems',
        'Computer Networks',
        'Database Management Systems',
        'Compiler Design',
        'Software Engineering',
      ],
    },
    {
      id: 'ai-data',
      title: 'Artificial Intelligence & Data',
      courses: [
        'Artificial Intelligence',
        'Machine Learning',
        'Python for Data Science',
        'Cloud Computing',
      ],
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity (Minor)',
      courses: [
        'Information Security',
        'Database Security & Access Control',
        'Network Security Fundamentals',
        'Cryptography Fundamentals',
      ],
    },
  ],
};
