export interface Capability {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  metric: string;
  metricLabel: string;
  bgSymbol: string; // Describes SVG icon background outline
}

export interface Brief {
  id: string;
  issueNum: string;
  title: string;
  summary: string;
  points: string[];
  date: string;
  classification: "RESTRICTED" | "PUBLIC BRIEF" | "CONFIDENTIAL";
  category: string;
}

export interface Signal {
  id: string;
  number: string;
  title: string;
  summary: string;
  date: string;
  trend: "UPWARD" | "STABLE" | "HIGH RISK" | "IMPENDING";
  content: string;
}

export interface ExpertNode {
  id: string;
  code: string;
  type: "diplomat" | "expert" | "energy" | "defense";
  role: string;
  region: string;
  experience: number;
  specialty: string[];
  x: number;
  y: number;
}

export interface Engagement {
  id: string;
  region: string;
  coords: { x: number; y: number }; // Percentage coords on world map
  scope: string;
  duration: string;
  jurisdictions: number;
  highlight: string;
  summary: string;
}
