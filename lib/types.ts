export type Lang = "en" | "vi";
export type Theme = "dark" | "light";

export interface BilingualString {
  en: string;
  vi: string;
}

export interface Stat {
  label: BilingualString;
  value: string | BilingualString;
  delta: BilingualString;
  tone?: string;
}

export interface Skill {
  name: string;
  level: string;
  domain: string;
}

export type MediaItem =
  | { type: "vimeo"; src: string }
  | { type: "image"; src: string };

export interface Project {
  id: string;
  title: string;
  sub: BilingualString;
  status: BilingualString;
  role: BilingualString;
  stack: string[];
  year: string;
  summary: BilingualString;
  link: string | null;
  linkLabel: string | BilingualString;
  cover: string | null;
  coverPortrait?: string;
  tag: string;
  media?: MediaItem[];
}

export interface ContactItem {
  kind: string;
  value: string;
  href: string;
  placeholder: boolean;
}

export type ExperienceType = "work" | "project" | "education";

export interface ExperienceEntry {
  type: ExperienceType;
  period: string;
  role: BilingualString;
  org: BilingualString;
  desc: BilingualString;
  tags: string[];
  placeholder?: boolean;
}

export interface PortfolioData {
  identity: {
    name: string;
    handle: string;
    role: BilingualString;
    location: BilingualString;
    status: BilingualString;
  };
  stats: Stat[];
  about: BilingualString;
  skills: Skill[];
  projects: Project[];
  contact: ContactItem[];
  tagline: BilingualString;
  cvUrl: string;
  experience: ExperienceEntry[];
}
