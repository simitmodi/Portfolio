export type ProjectCategory =
  | 'Artificial Intelligence'
  | 'Desktop Applications'
  | 'Automation'
  | 'Systems & Networking'
  | 'Cybersecurity'
  | 'Data Science'
  | 'Backend Engineering'
  | 'Web Applications'
  | 'Academic Projects'
  | 'Utilities';

export type ProjectClassification =
  | 'Flagship'
  | 'Featured'
  | 'Additional'
  | 'Archived'
  | 'Foundation';

export type ProjectStatus =
  | 'Active Development'
  | 'Completed'
  | 'Prototype'
  | 'Archived';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  layer: 'client' | 'application' | 'service' | 'storage' | 'external';
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectArchitecture {
  summary: string;
  diagramType:
    | 'timelogger'
    | 'stride'
    | 'transfiles'
    | 'ingress'
    | 'complaint-platform'
    | 'campuscloud'
    | 'image-enhancer'
    | 'pds-pipeline'
    | 'generic';
  components: string[];
  dataFlowSteps: string[];
}

export interface ProjectScreenshot {
  src?: string;
  alt: string;
  caption: string;
  fallbackTitle: string;
  fallbackMeta: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  secondaryCategories: ProjectCategory[];
  classification: ProjectClassification;
  featured: boolean;
  featuredOrder?: number;
  technologies: string[];
  languages: string[];
  frameworks: string[];
  platforms: string[];
  repositoryUrl: string;
  relatedRepoUrl?: string;
  relatedRepoLabel?: string;
  liveUrl?: string;
  downloadUrl?: string;
  screenshots: ProjectScreenshot[];
  motivation: string;
  problemStatement: string;
  architecture: ProjectArchitecture;
  workflow: string[];
  features: string[];
  engineeringChallenges: { title: string; detail: string }[];
  technicalDecisions: { decision: string; rationale: string }[];
  securityConsiderations: string[];
  performanceConsiderations?: string[];
  limitations: string[];
  learnings: string[];
  futureImprovements: string[];
  role: string;
  team: string;
  year: number;
  status: ProjectStatus;
  lastUpdated: string;
  recognition?: string;
}

export interface FoundationRepo {
  id: string;
  name: string;
  repositoryUrl: string;
  language: string;
  focus: string;
  summary: string;
  lastUpdated: string;
}
