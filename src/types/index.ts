export interface ApiResponse<T> {
  status: number;
  data: T;
  meta?: {
    count?: number;
    [key: string]: unknown;
  };
  error?: string;
}

export interface Metric {
  label: string;
  value: string;
  detail: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  status: string;
  arxivId: string;
  arxivUrl: string;
  code: string;
  summary: string;
  problemStatement: string;
  contributions: string[];
  metrics: Metric[];
}

export interface Paper {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  date: string;
  arxivId: string;
  pdfUrl: string;
  codeUrl: string;
  abstract: string;
  bibtex: string;
}

export interface Person {
  id?: string;
  name: string;
  role: string;
  affiliation?: string;
  focus: string;
  email?: string;
  github?: string;
  scholar?: string;
  linkedin?: string;
  photo?: string;
  tint?: string;
}

export interface PeopleGroup {
  faculty: Person[];
  team: Person[];
  alumni: Person[];
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  detail: string;
  tag?: string;
  text?: string;
  link?: string;
}
