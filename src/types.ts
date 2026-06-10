export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  contributions: string[];
  githubLink?: string;
  liveLink?: string;
  date: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  description: string[];
  technologies?: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  details: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
