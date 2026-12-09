export type SkillCategory =
  | "Languages"
  | "AI & ML"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "DevOps & Cloud"
  | "AI Infrastructure";

export interface Skill {
  name: string;
  category: SkillCategory;
  abbreviation: string;
  color: string;
  description: string;
}

export const categories = [
  "All",
  "Languages",
  "AI & ML",
  "Frontend",
  "Backend",
  "Databases",
  "DevOps & Cloud",
  "AI Infrastructure",
] as const;

export const skills: Skill[] = [
  {
    name: "Python",
    category: "Languages",
    abbreviation: "Py",
    color: "#3776AB",
    description: "AI development and backend engineering",
  },
  {
    name: "JavaScript",
    category: "Languages",
    abbreviation: "JS",
    color: "#F7DF1E",
    description: "Web application development",
  },
  {
    name: "Java",
    category: "Languages",
    abbreviation: "Ja",
    color: "#F89820",
    description: "Object-oriented programming",
  },
  {
    name: "SQL",
    category: "Languages",
    abbreviation: "SQL",
    color: "#38BDF8",
    description: "Relational data querying",
  },
  {
    name: "Machine Learning",
    category: "AI & ML",
    abbreviation: "ML",
    color: "#818CF8",
    description: "Predictive modeling and evaluation",
  },
  {
    name: "Deep Learning",
    category: "AI & ML",
    abbreviation: "DL",
    color: "#A78BFA",
    description: "Neural network architectures",
  },
  {
    name: "Generative AI",
    category: "AI & ML",
    abbreviation: "Gen",
    color: "#C084FC",
    description: "Intelligent content generation",
  },
  {
    name: "LLMs",
    category: "AI & ML",
    abbreviation: "LLM",
    color: "#22D3EE",
    description: "Large language model applications",
  },
  {
    name: "NLP",
    category: "AI & ML",
    abbreviation: "NLP",
    color: "#F472B6",
    description: "Natural language processing",
  },
  {
    name: "Scikit-learn",
    category: "AI & ML",
    abbreviation: "SK",
    color: "#F89939",
    description: "Machine learning pipelines",
  },
  {
    name: "NumPy",
    category: "AI & ML",
    abbreviation: "NP",
    color: "#4DABCF",
    description: "Numerical computation",
  },
  {
    name: "Pandas",
    category: "AI & ML",
    abbreviation: "PD",
    color: "#A78BFA",
    description: "Data analysis and transformation",
  },
  {
    name: "React",
    category: "Frontend",
    abbreviation: "Re",
    color: "#61DAFB",
    description: "Interactive user interfaces",
  },
  {
    name: "Next.js",
    category: "Frontend",
    abbreviation: "Nx",
    color: "#FFFFFF",
    description: "Modern React applications",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    abbreviation: "TW",
    color: "#38BDF8",
    description: "Responsive interface development",
  },
  {
    name: "HTML & CSS",
    category: "Frontend",
    abbreviation: "HC",
    color: "#E34F26",
    description: "Web development foundations",
  },
  {
    name: "FastAPI",
    category: "Backend",
    abbreviation: "FA",
    color: "#009688",
    description: "High-performance Python APIs",
  },
  {
    name: "Node.js",
    category: "Backend",
    abbreviation: "ND",
    color: "#68A063",
    description: "Server-side JavaScript",
  },
  {
    name: "Express.js",
    category: "Backend",
    abbreviation: "EX",
    color: "#CBD5E1",
    description: "Backend web services",
  },
  {
    name: "REST APIs",
    category: "Backend",
    abbreviation: "API",
    color: "#F472B6",
    description: "Application service integration",
  },
  {
    name: "MongoDB",
    category: "Databases",
    abbreviation: "MG",
    color: "#47A248",
    description: "Document-oriented databases",
  },
  {
    name: "PostgreSQL",
    category: "Databases",
    abbreviation: "PG",
    color: "#4169E1",
    description: "Relational database systems",
  },
  {
    name: "MySQL",
    category: "Databases",
    abbreviation: "MY",
    color: "#4479A1",
    description: "Structured data management",
  },
  {
    name: "SQLite",
    category: "Databases",
    abbreviation: "SQ",
    color: "#38BDF8",
    description: "Lightweight database applications",
  },
  {
    name: "Docker",
    category: "DevOps & Cloud",
    abbreviation: "DK",
    color: "#2496ED",
    description: "Application containerization",
  },
  {
    name: "Git",
    category: "DevOps & Cloud",
    abbreviation: "GT",
    color: "#F05032",
    description: "Source code version control",
  },
  {
    name: "GitHub Actions",
    category: "DevOps & Cloud",
    abbreviation: "GA",
    color: "#2088FF",
    description: "CI/CD automation",
  },
  {
    name: "Azure",
    category: "DevOps & Cloud",
    abbreviation: "AZ",
    color: "#0078D4",
    description: "Cloud computing fundamentals",
  },
  {
    name: "Vercel",
    category: "DevOps & Cloud",
    abbreviation: "VC",
    color: "#FFFFFF",
    description: "Frontend application deployment",
  },
  {
    name: "LangChain",
    category: "AI Infrastructure",
    abbreviation: "LC",
    color: "#22C55E",
    description: "LLM application orchestration",
  },
  {
    name: "RAG",
    category: "AI Infrastructure",
    abbreviation: "RAG",
    color: "#818CF8",
    description: "Retrieval-augmented generation",
  },
  {
    name: "AI Agents",
    category: "AI Infrastructure",
    abbreviation: "AG",
    color: "#A78BFA",
    description: "Agentic AI workflows",
  },
  {
    name: "LLMOps",
    category: "AI Infrastructure",
    abbreviation: "OPS",
    color: "#22D3EE",
    description: "Exploring LLM lifecycle management",
  },
  {
    name: "Agent Evaluation",
    category: "AI Infrastructure",
    abbreviation: "EV",
    color: "#FBBF24",
    description: "Exploring AI reliability and evaluation",
  },
  {
    name: "n8n",
    category: "AI Infrastructure",
    abbreviation: "n8n",
    color: "#EA4B71",
    description: "Workflow automation and integration",
  },
];