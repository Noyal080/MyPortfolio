export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      "JavaScript",
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Radix UI",
      "Hero UI",
      "Semantic UI",
      "Chakra UI",
      "React Native",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "NestJS",
      "REST API Design",
      "Authentication & Authorization",
      "OAuth 2.0",
    ],
  },
  {
    category: "Data & caching",
    skills: ["PostgreSQL", "SQL", "MongoDB", "Prisma ORM", "Redis"],
  },
  {
    category: "State & validation",
    skills: ["Redux Toolkit", "TanStack Query", "Context API", "Zod"],
  },
  {
    category: "Performance & build",
    skills: [
      "Code Splitting",
      "Lazy Loading",
      "Bundle Optimisation",
      "Webpack",
      "Babel",
      "Vite",
    ],
  },
  {
    category: "Testing",
    skills: ["Jest", "React Testing Library", "Cypress (working knowledge)"],
  },
  {
    category: "Workflow",
    skills: ["Git", "GitHub", "Code Review", "NPM Publishing"],
  },
  {
    category: "Content & data",
    skills: ["Strapi CMS", "Firebase"],
  },
  {
    category: "Accessibility",
    skills: ["WCAG", "Responsive Design", "Mobile-first Layouts"],
  },
];
