export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  architecture: {
    title: string;
    description: string;
  }[];
  github: string;
  demo: string;
  color: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "incidentpilot-ai",

    title: "IncidentPilot AI",

    subtitle: "Memory-Powered AI Incident Response Agent",

    category: "Agentic AI",

    description:
      "An intelligent incident response agent that retrieves historical incident resolutions and generates context-aware troubleshooting recommendations.",

    problem:
      "Engineering teams often encounter recurring incidents, but previous troubleshooting knowledge can be difficult to retrieve and reuse.",

    solution:
      "A memory-powered AI agent that combines historical incident retrieval with large language models to generate evidence-grounded troubleshooting recommendations.",

    features: [
      "Historical incident memory retrieval",
      "Context-aware troubleshooting recommendations",
      "Hindsight memory integration",
      "Groq LLM integration",
      "Retrieval-augmented generation",
      "Continuous incident feedback workflow",
      "FastAPI REST endpoints",
      "Interactive API documentation",
    ],

    technologies: [
      "Python",
      "FastAPI",
      "Hindsight",
      "Groq",
      "LLMs",
      "RAG",
      "REST APIs",
      "Vercel",
      "Render",
    ],

    architecture: [
      {
        title: "Incident Input",
        description: "Receive incident details from the user.",
      },
      {
        title: "Memory Retrieval",
        description:
          "Retrieve relevant historical incident resolutions using Hindsight.",
      },
      {
        title: "LLM Reasoning",
        description:
          "Generate context-aware recommendations using Groq LLM.",
      },
      {
        title: "Response Generation",
        description:
          "Return evidence-grounded troubleshooting recommendations.",
      },
      {
        title: "Feedback Loop",
        description:
          "Store resolved incidents as reusable operational knowledge.",
      },
    ],

    github: "",
    demo: "",
    color: "#818CF8",
    featured: true,
  },

  {
    id: "project-loop",

    title: "Project LOOP",

    subtitle: "AI Customer Feedback Intelligence Platform",

    category: "Generative AI & NLP",

    description:
      "An AI-powered customer feedback intelligence platform that transforms unstructured feedback into actionable business insights.",

    problem:
      "Organizations receive large amounts of customer feedback that can be difficult to analyze manually and convert into meaningful insights.",

    solution:
      "An AI-powered feedback analysis platform combining NLP, sentiment analysis, theme classification and an intelligent feedback assistant.",

    features: [
      "Automated sentiment analysis",
      "NLP-based theme classification",
      "Customer insight generation",
      "LLM-powered feedback assistant",
      "Deterministic fallback mechanisms",
      "Multi-tenant workspace foundation",
      "JWT authentication",
      "Basic role-based access control",
      "Interactive analytics dashboards",
      "Automated Voice-of-Customer reports",
    ],

    technologies: [
      "Python",
      "FastAPI",
      "NLP",
      "LLMs",
      "Generative AI",
      "JWT",
      "REST APIs",
      "Vercel",
      "Render",
    ],

    architecture: [
      {
        title: "Feedback Collection",
        description:
          "Receive unstructured customer feedback.",
      },
      {
        title: "NLP Processing",
        description:
          "Perform sentiment analysis and theme classification.",
      },
      {
        title: "AI Intelligence",
        description:
          "Generate customer insights and assistant responses.",
      },
      {
        title: "Analytics Dashboard",
        description:
          "Present feedback trends and actionable insights.",
      },
      {
        title: "Report Generation",
        description:
          "Generate automated Voice-of-Customer reports.",
      },
    ],

    github: "",
    demo: "",
    color: "#22D3EE",
    featured: true,
  },
];