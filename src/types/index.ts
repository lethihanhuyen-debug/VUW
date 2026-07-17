// Central domain types for the portfolio content layer.
// Keeping these separate from data/components follows the
// dependency-inversion spirit of Clean Architecture: presentation
// components depend on these contracts, not on raw data shapes.

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail" | "phone" | "mapPin" | "facebook";
}

export interface SiteInfo {
  name: string;
  role: string;
  tagline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  githubUsername: string;
  resumeUrl: string;
  availability: string;
}

export type TechCategory =
  | "Programming Languages"
  | "Frontend"
  | "Backend"
  | "Database"
  | "Software Engineering"
  | "Tools";

export type SkillLevel = "Familiar" | "Proficient" | "Advanced";

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  description: string;
  level: SkillLevel;
  levelScore: number; // 1-100, drives progress bars / radar chart
  projectSlugs: string[]; // slugs of projects using this technology
  relatedIds: string[]; // ids of related technologies, drives the relationship graph
}

export interface EducationEntry {
  school: string;
  degree: string;
  location: string;
  startYear: string;
  endYear: string;
  gpa: string;
  coursework: string[];
}

export interface Achievement {
  title: string;
  issuer: string;
  organization: string;
  year: string;
  description: string;
}

export interface TimelineMilestone {
  label: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  summary: string;
  milestones: TimelineMilestone[];
  technologies: string[]; // TechItem ids introduced/reinforced this year
  projectSlugs: string[];
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface GalleryImage {
  src: string | null; // null => render a placeholder
  alt: string;
  caption?: string;
}

export interface FolderNode {
  name: string;
  type: "folder" | "file";
  description?: string;
  children?: FolderNode[];
}

export interface ApiEndpointGroup {
  resource: string;
  description: string;
  endpoints: {
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    path: string;
    description: string;
  }[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  period: string;
  category: string;
  techBadges: string[]; // raw labels straight from the CV/brief, shown as badges
  repoUrl: string | null;
  liveUrl: string | null;
  coverImage: string | null;
  gallery: GalleryImage[];
  overview: string;
  problemStatement: string;
  objectives: string[];
  features: { title: string; description: string }[];
  architecture: {
    description: string;
    layers: { name: string; detail: string }[];
  };
  databaseDesign: {
    description: string;
    diagramAvailable: boolean;
    entities: { name: string; fields: string[] }[];
  };
  folderStructure: {
    available: boolean;
    tree: FolderNode[];
  };
  apiArchitecture: {
    description: string;
    groups: ApiEndpointGroup[];
  };
  authFlow: {
    available: boolean;
    steps: string[];
  };
  userFlow: string[];
  challenges: ChallengeSolution[];
  lessonsLearned: string[];
  futureImprovements: string[];
}
