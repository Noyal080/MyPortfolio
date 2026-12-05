export const profile = {
  name: "Noyal Nakarmi",
  firstName: "Noyal",
  lastName: "Nakarmi",
  title: "Full-Stack Developer",
  location: "Kathmandu, Nepal",
  timeZone: "Asia/Kathmandu",
  email: "noyal12.nakarmi@gmail.com",
  github: "https://github.com/Noyal080",
  githubHandle: "@Noyal080",
  linkedin: "https://www.linkedin.com/in/noyal-nakarmi-31057b183/",
  cv: "/Noyal_FullStack_CV.pdf",
  years: "3+",
  intro:
    "Full-stack developer with 3+ years shipping production web applications — React, Next.js and TypeScript on the front, NestJS and PostgreSQL behind it.",
  statement:
    "I design and ship full-stack web products: scalable React and Next.js interfaces, REST APIs, payment integrations and CMS-driven workflows. I solve hard problems, debug until they're gone, and mentor the developers around me while I do it.",
} as const;

export const capabilities = [
  {
    title: "Frontend architecture",
    body: "React, Next.js and TypeScript interfaces built on shared component patterns — Tailwind, Shadcn UI and Radix UI — with state handled by Redux Toolkit, TanStack Query and Context.",
  },
  {
    title: "APIs & backend",
    body: "NestJS and Node.js services, REST API design, OAuth 2.0 authentication, PostgreSQL with Prisma and Redis — and shaping API contracts together with backend engineers.",
  },
  {
    title: "Performance & integrations",
    body: "Code splitting, lazy loading and bundle optimisation. Stripe and eSewa payments, Strapi CMS and Firebase, with WCAG-aware, mobile-first layouts.",
  },
] as const;
