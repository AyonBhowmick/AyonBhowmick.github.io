// Shapes of the content in portfolio.ts. If a field is missing or misspelled,
// `npm run build` stops with an error that names it.
import type { IconName } from '../components/Icon';

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  status: string;
  /** big statement in the hero; the middle part gets the gradient */
  headline: [string, string, string];
  nameMain: string;
  nameAccent: string;
  role: [string, string];
  lead: string;
  email: string;
  location: string;
  github: string;
  githubLabel: string;
  linkedin: string;
  linkedinLabel: string;
  cv: string;
  codeCard: [string, string][];
}

export interface Orbit { roles: string[]; inner: string[]; outer: string[] }
export interface Fact { value: string; label: string; note: string }
export interface NavLink { id: string; label: string }
export interface About { paragraphs: string[]; now: string[] }

export type ResearchField = 'Energy' | 'Finance' | 'Health';

export interface Publication {
  status: 'published' | 'accepted';
  badge: string;
  title: string;
  authors: string[];
  /** your name exactly as in the author list (shown in bold) */
  me: string;
  field: ResearchField;
  methods: string[];
  venue: string;
  place: string;
  doi?: string;
}

export interface WorkInProgress { title: string; authors: string[]; venue: string }

export interface Shot { src: string; alt: string; w: number; h: number; contain?: boolean }

export type ProjectCategory = 'Web' | 'ML & Data' | 'Desktop & DB' | 'Game';

export interface Project {
  title: string;
  slug: string;
  kind: string;
  category: ProjectCategory;
  featured?: boolean;
  metric?: { value: string; label: string };
  tech: string[];
  description: string;
  highlights: string[];
  repo?: string;
  demo?: string;
  video?: string;
  /** Link to a version people can play in the browser. */
  play?: string;
  schema?: string[];
  shots: Shot[];
}

export interface SkillGroup { title: string; icon: IconName; items: string[] }
export interface EducationItem { period: string; degree: string; school: string; result: string }
export interface ExperienceItem { when: string; title: string; org: string; text: string }
export interface Achievement { title: string; note: string }
export interface Contact { heading: string; text: string; references: string; formEndpoint: string }
