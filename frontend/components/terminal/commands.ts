import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import { skills } from "@/data/skills";

export interface CommandResult {
  output: string;
  type: "success" | "error" | "info";
  action?: "clear" | "download" | "navigate";
  target?: string;
}

export const availableCommands = [
  "help",
  "whoami",
  "about",
  "education",
  "skills",
  "experience",
  "projects",
  "certifications",
  "github",
  "linkedin",
  "resume",
  "contact",
  "clear",
  "history",
  "neofetch",
  "date",
  "echo",
  "pwd",
  "ls",
  "version",
  "exit",
];

export function executeCommand(
  input: string,
  history: string[]
): CommandResult {
  const trimmedInput = input.trim();

  const [rawCommand, ...args] =
    trimmedInput.split(/\s+/);

  const command = rawCommand.toLowerCase();

  switch (command) {
    case "help":
      return {
        type: "info",
        output: `
AVAILABLE COMMANDS
────────────────────────────────────

help           Show available commands
whoami         Display developer identity
about          Professional introduction
education      Academic qualifications
skills         Technical skills
experience     Professional experience
projects       Featured AI projects
certifications Professional certifications
github         Open GitHub profile
linkedin       Open LinkedIn profile
resume         Download resume
contact        Contact information
neofetch       Display system information
history        Show command history
date           Display current date
echo           Print supplied text
pwd            Show current directory
ls             List portfolio directories
version        Display terminal version
clear          Clear terminal
exit           Close terminal session

KEYBOARD SHORTCUTS
────────────────────────────────────

↑ / ↓          Navigate command history
Tab            Autocomplete commands
Ctrl + L       Clear terminal
Enter          Execute command
        `.trim(),
      };

    case "whoami":
      return {
        type: "success",
        output: `
Sambet Sai Hrishi

AI Engineer & Software Developer
Computer Science and AI Graduate
Secunderabad, India

Status: Open to opportunities
        `.trim(),
      };

    case "about":
      return {
        type: "info",
        output: `
Computer Science and Artificial Intelligence
graduate (2026) passionate about building
practical AI applications.

Hands-on experience with Python, Generative AI,
LLMs, RAG, AI agents, FastAPI and REST APIs.

Strong foundations in object-oriented programming,
data structures and algorithms.

Interests:
  • Intelligent applications
  • Agentic AI
  • Retrieval-Augmented Generation
  • Backend engineering
  • Continuous learning
        `.trim(),
      };

    case "education":
      return {
        type: "success",
        output: `
ACADEMIC QUALIFICATIONS
────────────────────────────────────

Institution : Loyola Academy
Degree      : B.Sc. Computer Science & AI
Duration    : 2023 - 2026
Aggregate   : 90%
Location    : Secunderabad, India
        `.trim(),
      };

    case "skills": {
      const groupedSkills = skills.reduce<
        Record<string, string[]>
      >((groups, skill) => {
        if (!groups[skill.category]) {
          groups[skill.category] = [];
        }

        groups[skill.category].push(skill.name);

        return groups;
      }, {});

      const output = Object.entries(groupedSkills)
        .map(
          ([category, items]) =>
            `${category.toUpperCase()}\n${items.join(" · ")}`
        )
        .join("\n\n");

      return {
        type: "success",
        output: `
TECHNICAL SKILLS
────────────────────────────────────

${output}
        `.trim(),
      };
    }

    case "experience":
      return {
        type: "success",
        output: `
PROFESSIONAL EXPERIENCE
────────────────────────────────────

Company  : Zidio Development
Role     : Web Development Intern
Duration : August 2026 - November 2026
Location : Remote

KEY CONTRIBUTIONS

• Developed Python-based backend features
  and REST APIs using FastAPI.

• Used Git, GitHub and GitHub Actions
  for version control and automated testing.

• Troubleshot backend bugs and maintained
  technical documentation.

• Collaborated in an Agile development team.
        `.trim(),
      };

    case "projects":
      return {
        type: "success",
        output: `
FEATURED ENGINEERING PROJECTS
────────────────────────────────────

${projects
  .map(
    (project, index) =>
      `[0${index + 1}] ${project.title}
     ${project.subtitle}

     ${project.description}

     Technologies:
     ${project.technologies.join(" · ")}`
  )
  .join("\n\n")}

Visit the Projects section for detailed case studies.
        `.trim(),
      };

    case "certifications":
      return {
        type: "success",
        output: `
CERTIFICATIONS
────────────────────────────────────

${certifications
  .map(
    (certificate, index) =>
      `[0${index + 1}] ${certificate.title}
     Issuer: ${certificate.issuer}`
  )
  .join("\n\n")}
        `.trim(),
      };

    case "github":
      return {
        type: "success",
        output: "Opening GitHub profile...",
        action: "navigate",
        target:
          "https://github.com/sambetsaihrishi-sys",
      };

    case "linkedin":
      return {
        type: "success",
        output: "Opening LinkedIn profile...",
        action: "navigate",
        target:
          "https://www.linkedin.com/in/sai-hrishi-sambet-98005b309/",
      };

    case "resume":
      return {
        type: "success",
        output: "Starting resume download...",
        action: "download",
        target: "/resume/resume.pdf",
      };

    case "contact":
      return {
        type: "info",
        output: `
CONTACT INFORMATION
────────────────────────────────────

Email:
sambetsaihrishi@gmail.com

GitHub:
github.com/sambetsaihrishi-sys

LinkedIn:
linkedin.com/in/sai-hrishi-sambet-98005b309

Location:
Secunderabad, India

Available for AI Engineering and
Software Development opportunities.
        `.trim(),
      };

    case "neofetch":
      return {
        type: "success",
        output: `
   ██╗  ██╗     HRISHIOS
   ██║  ██║     ──────────────────────
   ███████║     User: Sambet Sai Hrishi
   ██╔══██║     Role: AI Engineer
   ██║  ██║     OS: HrishiOS
   ╚═╝  ╚═╝     Version: 1.0.0

                Frontend: Next.js
                Language: TypeScript
                Styling: Tailwind CSS
                Graphics: Three.js
                Animation: Motion
                Theme: Midnight AI
                Terminal: Web Shell
                Status: Operational

                [■] [■] [■] [■] [■]
        `.trim(),
      };

    case "history":
      return {
        type: "info",
        output:
          history.length > 0
            ? history
                .map(
                  (item, index) =>
                    `${index + 1}  ${item}`
                )
                .join("\n")
            : "No command history available.",
      };

    case "date":
      return {
        type: "info",
        output: new Date().toLocaleString(),
      };

    case "echo":
      return {
        type: "info",
        output: args.join(" "),
      };

    case "pwd":
      return {
        type: "info",
        output: "/home/hrishi/portfolio",
      };

    case "ls":
      return {
        type: "success",
        output: `
about/
education/
experience/
skills/
projects/
certifications/
github/
playground/
resume.pdf
contact/
        `.trim(),
      };

    case "version":
      return {
        type: "info",
        output: "HrishiOS Web Terminal v1.0.0",
      };

    case "clear":
      return {
        type: "success",
        output: "",
        action: "clear",
      };

    case "exit":
      return {
        type: "info",
        output:
          "Session ended. You can enter another command to continue.",
      };

    default:
      return {
        type: "error",
        output: `Command not found: ${command}

Type 'help' to view available commands.`,
      };
  }
}