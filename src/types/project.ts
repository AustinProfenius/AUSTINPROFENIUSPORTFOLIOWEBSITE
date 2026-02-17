export type ProjectType = "web" | "mobile" | "ios" | "android" | "data-science" | "design" | "game";

export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  description: string;
  shortDescription: string;
  techStack: string[];
  thumbnail?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: number;
  context: string;
  // Optional sections - project page renders based on what's present
  videoUrl?: string;
  youtubeUrl?: string;
  pdfUrl?: string;
  role?: string[];
  timeline?: string;
  overview?: string[];
  problems?: string[];
  solutions?: string[];
  technicalDetails?: {
    title: string;
    description: string;
    highlighted: boolean;
  }[];
  outcomes?: { value: string; label: string }[];
  keyFeatures?: { icon: string; label: string }[];
  galleryImages?: { src: string; title: string; description: string }[];
  nextProject?: string;
  pipelineSteps?: PipelineStep[];
  // Data science specific
  methodology?: string[];
  results?: string[];
}

export interface PipelineStep {
  name: string;
  description: string;
  icon: string;
  status: "complete" | "active" | "pending";
}

export interface ArchiveEntry {
  year: number;
  name: string;
  context: string;
  techStack: string[];
  url: string;
  slug?: string;
  /** YYYYMM for sub-year sorting (not displayed). E.g. 202511 = Nov 2025 */
  sortDate: number;
}
