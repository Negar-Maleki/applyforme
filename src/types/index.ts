// ─── CV / File types ────────────────────────────────────────────────────────

export type FileStatus = "idle" | "uploading" | "success" | "error";

export interface UploadedCV {
  id: string;
  name: string;
  size: number;
  type: "pdf" | "docx";
  uploadedAt: Date;
  status: "active" | "archived";
}

export interface FileValidation {
  valid: boolean;
  message: string;
  type: "error" | "warning" | "info";
}

export interface UploadState {
  file: File | null;
  progress: number;
  status: FileStatus;
  validation: FileValidation | null;
}

// ─── Candidate Profile ───────────────────────────────────────────────────────

export interface ExperienceEntry {
  company: string;
  role: string;
  duration: string;
  years: number;
  highlights: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  year: number;
}

export interface CandidateProfile {
  id: string;
  name: string;
  title: string;
  email?: string;
  location?: string;
  summary: string;
  skills: string[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
  projects: string[];
  languages?: string[];
}

// ─── Job Analysis ────────────────────────────────────────────────────────────

export interface JobProfile {
  role_title: string;
  company: string | null;
  location: string;
  employment_type: string;
  salary: string | null;
  summary: string;
  required_skills: string[];
  nice_to_have: string[];
  responsibilities: string[];
  application_questions: string[];
  seniority_level: string;
  tech_stack: string[];
}

// ─── Match Score ─────────────────────────────────────────────────────────────

export interface MatchScore {
  overall_score: number;
  skills_score: number;
  experience_score: number;
  strengths: string[];
  gaps: string[];
  recommendation: string;
  fit_label: "Strong Fit" | "Good Fit" | "Partial Fit" | "Weak Fit";
}

// ─── Application ─────────────────────────────────────────────────────────────

export interface ApplicationAnswer {
  question: string;
  answer: string;
}

export interface GeneratedApplication {
  cover_letter: string;
  application_answers: ApplicationAnswer[];
  key_selling_points: string[];
}

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}
