export interface Project {
  title: string;
  description: string;
  /** Where it was built / my part in it, taken from my CV. */
  role: string;
  contribution?: string;
  techStack: string[];
  link?: string;
  category: string;
}

export const projects: Project[] = [
  {
    title: "AI Portfolio Generator",
    description:
      "Full-stack SaaS application that converts a developer's GitHub profile or resume into a professional portfolio within minutes using AI.",
    role: "Full-stack developer",
    contribution:
      "Built end to end: GitHub and Google OAuth, AI content generation, a drag-and-drop editor, and GitHub auto-sync with versioning and revert.",
    techStack: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "TypeScript",
      "OpenAI",
      "Groq",
      "Tailwind CSS",
    ],
    link: "https://ai-portfolio-generator-demo.vercel.app",
    category: "Personal Project",
  },
  {
    title: "Clinic Management System",
    description:
      "End-to-end patient flow management system covering reception intake, doctor consultations, department routing, lab orders, and result reporting.",
    role: "Frontend Engineer",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Redux Toolkit", "REST API"],
    category: "Zeta Labs",
  },
  {
    title: "Pharmacy Management System",
    description:
      "Pharmacist user system to manage medicine inventory, sales, purchases, and stock tracking with real-time updates.",
    role: "Frontend Engineer",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Hero UI"],
    category: "Zeta Labs",
  },
  {
    title: "Payment Gateway Integration",
    description:
      "Integrated Stripe and eSewa payment gateways covering general bookings, subscription billing, and membership renewal flows.",
    role: "Frontend Engineer",
    techStack: ["React", "Stripe", "eSewa", "TypeScript", "Tailwind CSS"],
    category: "Zeta Labs",
  },
  {
    title: "Learning Management System",
    description:
      "End-to-end LMS enabling instructors to author lessons and learners to track progress with a modular component architecture.",
    role: "Frontend Developer",
    techStack: ["React", "Context API", "Semantic UI", "Tailwind CSS"],
    link: "https://webdoko.com",
    category: "Corpola Tech",
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full e-commerce platform with admin dashboard, product management, and global state management with Redux.",
    role: "Frontend Developer",
    techStack: ["React", "Tailwind CSS", "Semantic UI", "Redux"],
    link: "https://sushibelgium.be",
    category: "Corpola Tech",
  },
  {
    title: "Sushi Belgium Mobile App",
    description:
      "Cross-platform mobile application with user-friendly, accessible UI/UX and responsive design across all device sizes.",
    role: "Frontend Developer",
    techStack: ["React Native", "React Native Paper", "Redux", "TypeScript"],
    link: "https://play.google.com/store/apps/details?id=com.deadcat.sushibelgiumapp",
    category: "Corpola Tech",
  },
  {
    title: "Seuiecommerce NPM Package",
    description:
      "Open-source NPM package providing plug-and-play e-commerce layout components for React projects with responsive designs.",
    role: "Author",
    contribution:
      "Designed, built and published; adopted internally at Corpola Tech to standardise UI patterns.",
    techStack: [
      "React",
      "Chart.js",
      "Bootstrap CSS",
      "Semantic UI",
      "Babel",
      "Webpack",
    ],
    link: "https://www.npmjs.com/package/seuiecommerce",
    category: "Open Source",
  },
  {
    title: "Travel Itinerary NPM Package",
    description:
      "NPM package for geolocation-related planning with interactive maps and route visualization for travel applications.",
    role: "Author",
    techStack: ["React", "React Leaflet", "CSS", "Babel", "Webpack", "OSM", "NPM"],
    link: "https://www.npmjs.com/package/travel-itinerary",
    category: "Open Source",
  },
];

/** Friendly label for a project's external link. */
export function linkLabel(url: string): string {
  if (url.includes("play.google.com")) return "Google Play";
  if (url.includes("npmjs.com")) return "npm";
  return "Live site";
}
