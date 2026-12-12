export type SkillMaturity = 'practical' | 'academic';

export interface SkillItem {
  name: string;
  maturity: SkillMaturity;
  context?: string;
}

export interface SkillDiscipline {
  id: string;
  title: string;
  subtitle: string;
  tier: 'primary' | 'secondary' | 'supporting';
  skills: SkillItem[];
}

export interface EngineeringFocusDomain {
  id: string;
  number: string;
  title: string;
  iconName: 'cpu' | 'monitor' | 'shield';
  description: string;
  interests: string[];
  verifiedTechnologies: string[];
  relatedProjectSlugs: string[];
  academicNote?: string;
}

export interface ExperienceRole {
  title: string;
  startDate: string;
  endDate: string;
  isCurrent?: boolean;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  organisation: string;
  category: 'Leadership & Operations' | 'Skill-Based Training';
  location: string;
  mode: string;
  durationSummary: string;
  roles: ExperienceRole[];
  highlights: string[];
  relatedProjectSlugs?: string[];
  verificationNote?: string;
}

export interface CourseworkGroup {
  id: string;
  title: string;
  courses: string[];
}

export interface EducationInfo {
  degree: string;
  major: string;
  minorDegree: string;
  institution: string;
  university: string;
  location: string;
  duration: string;
  expectedGraduation: string;
  cgpa: string;
  minorHighlight: string;
  courseworkGroups: CourseworkGroup[];
}

export interface ExploringCategory {
  id: string;
  title: string;
  statusLabel: 'Actively Exploring' | 'Areas of Interest';
  description: string;
  homepageTopics: string[];
  allTopics: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  type: 'Competition' | 'Hackathon' | 'Leadership' | 'Training' | 'Certification';
  issuer: string;
  scope?: string;
  date: string;
  description: string;
  skills: string[];
  relatedProjectSlug?: string;
  credentialId?: string;
  verificationUrl?: string;
}

export interface GitHubRepoSummary {
  name: string;
  fullName: string;
  url: string;
  description: string | null;
  language: string | null;
  pushedAt: string;
  stars: number;
  fork: boolean;
  archived: boolean;
}

export interface GitHubActivityData {
  username: string;
  profileUrl: string;
  publicReposCount: number;
  topLanguages: { name: string; repoCount: number }[];
  recentRepos: GitHubRepoSummary[];
  fetchedAt: string;
  isFallback: boolean;
}
