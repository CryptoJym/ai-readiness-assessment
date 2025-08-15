export interface AssessmentItem {
  id: number;
  domain: string;
  question: string;
  audience: string[];
}

export interface DomainScore {
  domain: string;
  score: number;
  itemCount: number;
}

export const assessmentDomains = [
  "Mindset & Ethics",
  "Governance & Risk",
  "Opportunity Discovery & Portfolio",
  "Workflow Integration & Prompting",
  "Verification & Quality",
  "Execution Discipline (4DX)",
  "Culture & Change (Trust & Inclusion)"
] as const;

// Professional color palette for each domain
export const domainColors = {
  "Mindset & Ethics": {
    primary: "#8B5CF6", // Purple - represents wisdom, consciousness
    secondary: "#A78BFA",
    light: "#EDE9FE",
    dark: "#6D28D9"
  },
  "Governance & Risk": {
    primary: "#EF4444", // Red - represents protection, security
    secondary: "#F87171",
    light: "#FEE2E2",
    dark: "#DC2626"
  },
  "Opportunity Discovery & Portfolio": {
    primary: "#F59E0B", // Amber - represents discovery, innovation
    secondary: "#FCD34D",
    light: "#FEF3C7",
    dark: "#D97706"
  },
  "Workflow Integration & Prompting": {
    primary: "#10B981", // Emerald - represents growth, integration
    secondary: "#34D399",
    light: "#D1FAE5",
    dark: "#059669"
  },
  "Verification & Quality": {
    primary: "#3B82F6", // Blue - represents trust, quality
    secondary: "#60A5FA",
    light: "#DBEAFE",
    dark: "#2563EB"
  },
  "Execution Discipline (4DX)": {
    primary: "#EC4899", // Pink - represents energy, execution
    secondary: "#F472B6",
    light: "#FCE7F3",
    dark: "#DB2777"
  },
  "Culture & Change (Trust & Inclusion)": {
    primary: "#14B8A6", // Teal - represents collaboration, inclusivity
    secondary: "#2DD4BF",
    light: "#CCFBF1",
    dark: "#0D9488"
  }
};

export type Domain = typeof assessmentDomains[number];

export const assessmentItems: AssessmentItem[] = [
  // Mindset & Ethics
  { id: 1, domain: "Mindset & Ethics", question: "Our leaders consistently frame AI as augmentation rather than replacement.", audience: ["Executives", "Managers"] },
  { id: 2, domain: "Mindset & Ethics", question: "We have clear ethical principles guiding AI use across the organization.", audience: ["Executives"] },
  { id: 3, domain: "Mindset & Ethics", question: "Employees feel safe discussing AI mistakes and lessons learned.", audience: ["Managers", "Team"] },
  { id: 4, domain: "Mindset & Ethics", question: "The organization has a written AI code of ethics accessible to all employees.", audience: ["Executives", "Managers"] },
  
  // Governance & Risk
  { id: 5, domain: "Governance & Risk", question: "We have a well-defined AI governance structure (e.g., council, federated model).", audience: ["Executives"] },
  { id: 6, domain: "Governance & Risk", question: "There is a single secure portal for accessing AI tools in our organization.", audience: ["Executives", "IT"] },
  { id: 7, domain: "Governance & Risk", question: "We actively monitor AI outputs for compliance and risk.", audience: ["Managers"] },
  { id: 8, domain: "Governance & Risk", question: "We conduct periodic audits of AI systems for fairness and security.", audience: ["Executives", "IT"] },
  
  // Opportunity Discovery & Portfolio
  { id: 9, domain: "Opportunity Discovery & Portfolio", question: "Each team has documented AI use cases with business-value hypotheses.", audience: ["Managers", "Team"] },
  { id: 10, domain: "Opportunity Discovery & Portfolio", question: "We have a portfolio process that balances small pilots with platform investments.", audience: ["Executives"] },
  { id: 11, domain: "Opportunity Discovery & Portfolio", question: "We allocate sufficient budget to AI platforms (infrastructure, talent, governance).", audience: ["Executives"] },
  { id: 12, domain: "Opportunity Discovery & Portfolio", question: "We evaluate AI use cases based on both ROI and ethical considerations.", audience: ["Executives", "Managers"] },
  
  // Workflow Integration & Prompting
  { id: 13, domain: "Workflow Integration & Prompting", question: "AI tools are embedded into daily workflows and standard operating procedures.", audience: ["Managers", "Team"] },
  { id: 14, domain: "Workflow Integration & Prompting", question: "Employees receive training on prompting AI effectively.", audience: ["Managers"] },
  { id: 15, domain: "Workflow Integration & Prompting", question: "We regularly update our prompt and workflow patterns for AI tasks.", audience: ["Managers", "Team"] },
  { id: 16, domain: "Workflow Integration & Prompting", question: "We have team-specific AI charters that outline responsibilities, norms and boundaries.", audience: ["Managers"] },
  
  // Verification & Quality
  { id: 17, domain: "Verification & Quality", question: "AI-generated outputs are systematically reviewed against a shared checklist.", audience: ["Managers", "Team"] },
  { id: 18, domain: "Verification & Quality", question: "We require AI-generated content to include source citations and metadata footers.", audience: ["Managers"] },
  { id: 19, domain: "Verification & Quality", question: "Our teams regularly update checklists to address new failure modes.", audience: ["Managers", "Team"] },
  { id: 20, domain: "Verification & Quality", question: "We log verification results and track error rates from AI outputs.", audience: ["Managers", "IT"] },
  
  // Execution Discipline (4DX)
  { id: 21, domain: "Execution Discipline (4DX)", question: "We have defined AI-related Wildly Important Goals (WIGs) for our team.", audience: ["Managers"] },
  { id: 22, domain: "Execution Discipline (4DX)", question: "We track lead measures (e.g., adoption patterns, output reviews) weekly.", audience: ["Managers", "Team"] },
  { id: 23, domain: "Execution Discipline (4DX)", question: "Our team uses a scoreboard to monitor AI adoption progress and quality.", audience: ["Managers", "Team"] },
  { id: 24, domain: "Execution Discipline (4DX)", question: "We hold weekly accountability meetings to discuss AI adoption commitments.", audience: ["Managers", "Team"] },
  { id: 25, domain: "Execution Discipline (4DX)", question: "Our AI execution cadence includes regular sharing of wins and lessons learned.", audience: ["Managers", "Team"] },
  
  // Culture & Change (Trust & Inclusion)
  { id: 26, domain: "Culture & Change (Trust & Inclusion)", question: "Communication around AI emphasizes augmentation and upskilling.", audience: ["Executives", "Managers"] },
  { id: 27, domain: "Culture & Change (Trust & Inclusion)", question: "Recognition systems (badges, reviews) encourage ongoing AI use.", audience: ["Managers", "HR"] },
  { id: 28, domain: "Culture & Change (Trust & Inclusion)", question: "Managers model AI use, provide coaching prompts, and foster psychological safety.", audience: ["Managers"] },
  { id: 29, domain: "Culture & Change (Trust & Inclusion)", question: "The majority of employees participate in learning sessions and upskilling programs.", audience: ["Managers", "HR"] }
];

export const ratingScale = [
  { value: 1, label: "Strongly disagree / not in place" },
  { value: 2, label: "Disagree / rare or ad-hoc" },
  { value: 3, label: "Neutral / emerging practice" },
  { value: 4, label: "Agree / consistently practiced" },
  { value: 5, label: "Strongly agree / exemplary standard" }
];

export function getScoreInterpretation(score: number): {
  level: string;
  description: string;
  color: string;
} {
  if (score >= 4.6) return {
    level: "Exemplary",
    description: "World-class practices; continue to share learnings and mentor others.",
    color: "text-green-600"
  };
  if (score >= 3.6) return {
    level: "Mature",
    description: "Practices are broadly implemented; focus on refinement and scaling.",
    color: "text-blue-600"
  };
  if (score >= 2.6) return {
    level: "Emerging",
    description: "Some practices exist, but gaps are significant; targeted improvement needed.",
    color: "text-yellow-600"
  };
  return {
    level: "Needs Improvement",
    description: "Little to no structure in place; immediate investment required.",
    color: "text-red-600"
  };
}