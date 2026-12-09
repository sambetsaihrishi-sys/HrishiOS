export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  skills: string[];
  color: string;
  abbreviation: string;
  credentialId?: string;
  credentialUrl?: string;
  certificateUrl?: string;
}

export const certifications: Certification[] = [
  {
    id: "anthropic-agent-skills",
    title: "Introduction to Agent Skills",
    issuer: "Anthropic",
    category: "Artificial Intelligence",
    description:
      "Introduction to agent skills and reusable capabilities for AI-powered workflows.",
    skills: [
      "AI Agents",
      "Agent Skills",
      "AI Workflows",
    ],
    color: "#D97757",
    abbreviation: "A",
    credentialId: "",
    credentialUrl: "",
    certificateUrl: "",
  },
  {
    id: "ibm-ai-fundamentals",
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    category: "Artificial Intelligence",
    description:
      "Foundational knowledge of artificial intelligence, machine learning and AI applications.",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "AI Fundamentals",
    ],
    color: "#4589FF",
    abbreviation: "IBM",
    credentialId: "",
    credentialUrl: "",
    certificateUrl: "",
  },
  {
    id: "python-using-ai",
    title: "Python using AI",
    issuer: "AI for Techies",
    category: "Programming",
    description:
      "Exploration of Python programming with AI-assisted development techniques.",
    skills: [
      "Python",
      "AI-assisted Development",
      "Programming",
    ],
    color: "#A78BFA",
    abbreviation: "AI",
    credentialId: "",
    credentialUrl: "",
    certificateUrl: "",
  },
  {
    id: "basics-of-python",
    title: "Basics of Python",
    issuer: "Unianthena",
    category: "Programming",
    description:
      "Foundational Python programming concepts and computational problem-solving.",
    skills: [
      "Python",
      "Programming Fundamentals",
      "Problem Solving",
    ],
    color: "#22D3EE",
    abbreviation: "UA",
    credentialId: "",
    credentialUrl: "",
    certificateUrl: "",
  },
  {
    id: "java-full-stack",
    title: "Java Full Stack",
    issuer: "Loyola Academy",
    category: "Software Engineering",
    description:
      "Java programming and foundational full-stack application development.",
    skills: [
      "Java",
      "Full-Stack Development",
      "Software Engineering",
    ],
    color: "#34D399",
    abbreviation: "LA",
    credentialId: "",
    credentialUrl: "",
    certificateUrl: "",
  },
];