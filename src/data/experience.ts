export interface Job {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface Education {
  period: string;
  title: string;
  institution: string;
  location: string;
}

export const jobs: Job[] = [
  {
    period: "Sep 2024 — Oct 2026",
    role: "Frontend Engineer",
    company: "Zeta Labs",
    location: "Kuleswor, Kathmandu",
    summary:
      "Building product interfaces and payment flows for a multi-product platform, working with backend engineers to shape REST API contracts.",
    highlights: [
      "Architected and delivered a complex mono-platform web application with React, TypeScript, Tailwind CSS and Shadcn UI.",
      "Built the company's public portfolio with Next.js, TypeScript and Tailwind CSS, integrating an SMTP mail service.",
      "Developed a resource-access web application with React, TanStack Query and Hero UI; used code splitting and lazy loading to reduce the initial bundle size.",
      "Integrated Stripe and eSewa payment gateways across bookings, subscription billing and membership renewals.",
      "Developed the Clinic Management System covering reception intake, consultations, department routing, lab orders and result reporting.",
      "Built a Pharmacy Management System for medicine inventory, sales, purchases and stock tracking.",
      "Defined scalable architecture patterns with the team and mentored junior developers through code reviews and best practices.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Shadcn UI",
      "TanStack Query",
      "Hero UI",
      "Stripe",
      "eSewa",
    ],
  },
  {
    period: "Apr 2023 — Sep 2024",
    role: "Frontend Developer",
    company: "Corpola Tech",
    location: "Sankhamul, Lalitpur",
    summary:
      "Designed and implemented web and mobile applications, and published reusable open-source NPM packages.",
    highlights: [
      "Designed and implemented a Learning Management System with React, Semantic UI and Context API, letting instructors author lessons and learners track progress.",
      "Built an e-commerce platform with an admin dashboard using React, Tailwind CSS, Semantic UI and Redux.",
      "Authored and published a custom NPM package of reusable e-commerce layout components, improving team speed and code reuse.",
      "Developed a cross-platform mobile application with accessible, responsive UI across all device sizes.",
    ],
    tech: [
      "React",
      "React Native",
      "Redux",
      "Context API",
      "Semantic UI",
      "Tailwind CSS",
      "NPM",
    ],
  },
];

export const education: Education[] = [
  {
    period: "2018 — 2023",
    title: "BSc Computer Science and Information Technology",
    institution: "Kathmandu Bernhardt College",
    location: "Bafal, Kathmandu",
  },
  {
    period: "2016 — 2018",
    title: "+2 High School",
    institution: "Kathmandu Bernhardt College",
    location: "Balkhu, Kathmandu",
  },
];
