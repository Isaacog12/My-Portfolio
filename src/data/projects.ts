/**
 * Every project on the site lives in this array.
 * Missing links are simply omitted from the UI — add them when they exist.
 */

export type FeaturedProject = {
  slug: string;
  name: string;
  featured: true;
  summary: string;
  problem: string;
  built: string[];
  role: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export type CompactProject = {
  slug: string;
  name: string;
  featured: false;
  /** Empty until a one-line description exists. */
  summary: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export type Project = FeaturedProject | CompactProject;

export const projects: Project[] = [
  {
    slug: "tixnaija",
    name: "TixNaija",
    featured: true,
    summary:
      "Event ticketing and marketplace where buyers find events and organizers sell and manage tickets.",
    problem:
      "Organizers were running ticketing through chat messages and manual lists, which made selling tickets and checking them at the gate slow and error-prone.",
    built: [
      "Buyer marketplace: browse events, choose a ticket tier and complete checkout.",
      "Organizer workspace for publishing events, managing ticket tiers and tracking orders.",
      "Supabase for authentication, event data and files, with TanStack Start server functions behind the marketplace.",
    ],
    role: "Solo build — product design, frontend, data model and deployment.",
    stack: ["React", "TypeScript", "TanStack Start", "Supabase", "Tailwind"],
    // Reused from the previous site — confirm this is still the canonical live URL.
    liveUrl: "https://www.tixnaija.name.ng/",
    repoUrl: "https://github.com/Isaacog12/tixnaija",
  },
  {
    slug: "vunatransport",
    name: "VunaTransport",
    featured: true,
    summary: "Campus keke ride-hailing app that connects riders with drivers.",
    problem:
      "Campus transport ran on phone calls and roadside haggling, so riders could not see which keke was free and drivers had no steady stream of requests.",
    built: [
      "Rider flow for setting pickup and drop-off points and requesting a nearby keke.",
      "Driver flow for accepting trips and moving them through pickup, in-trip and completed states.",
      "PostGIS queries for nearby-driver matching and trip distance, on a PostgreSQL schema managed through Supabase.",
    ],
    role: "Full-stack development — rider and driver interfaces, geospatial queries and data model.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind",
      "Supabase",
      "PostgreSQL",
      "PostGIS",
    ],
    // TODO: add the live URL and the public repository URL.
  },
  {
    slug: "securecert",
    name: "SecureCert",
    featured: true,
    summary: "Blockchain-based academic certificate issuance and verification.",
    problem:
      "Paper and PDF certificates are easy to forge, and employers have no quick way to confirm one with the institution that issued it.",
    built: [
      "Solidity certificate registry with Hardhat tests and deployment scripts.",
      "Node.js and Express API using Prisma to record certificate hashes and pin metadata to IPFS through Pinata.",
      "React interface where institutions issue certificates and verifiers check them through MetaMask.",
    ],
    role: "Smart contract and full-stack development.",
    stack: [
      "Ethereum",
      "Solidity",
      "Hardhat",
      "Node.js",
      "Express",
      "Prisma",
      "IPFS / Pinata",
      "MetaMask",
      "React",
    ],
    repoUrl: "https://github.com/Isaacog12/Project",
    // TODO: add a live demo URL if one is deployed.
  },
  {
    slug: "student-cloud-hub",
    name: "Student Cloud Hub",
    featured: true,
    summary:
      "Student management with courses, attendance, grades, analytics and an AI assistant.",
    problem:
      "Course records, attendance and grades sat in separate spreadsheets, which made it hard for staff to see how a student or a class was actually doing.",
    built: [
      "Course, attendance and grade records modeled in Supabase and read through TanStack Query.",
      "Analytics views that summarize attendance and grade trends per course and per student.",
      "Gemini-powered assistant for asking about student and course information in plain language.",
    ],
    role: "Full-stack development and Gemini API integration.",
    stack: ["React", "TypeScript", "Supabase", "Google Gemini", "TanStack Query"],
    repoUrl: "https://github.com/Isaacog12/student-cloud-hub",
  },
  {
    slug: "favys-refresh",
    name: "Favys Refresh",
    featured: false,
    summary: "Single-vendor fashion store for clothes and shoes.",
    stack: ["TanStack Start", "Supabase", "Tailwind"],
    // TODO: add the live URL and the public repository URL.
  },
  {
    slug: "assignhub",
    name: "AssignHub",
    featured: false,
    summary: "Assignment submission app with file uploads.",
    stack: ["Node.js", "Express", "SQLite", "Multer"],
    liveUrl: "https://assignhub-am9o.onrender.com",
    // TODO: add the public repository URL.
  },
  {
    slug: "nvr-portal",
    name: "NVR-Portal",
    featured: false,
    // TODO: replace with the one-line description of the portal.
    summary: "",
    stack: ["React", "Vite"],
    // TODO: add the live URL and the public repository URL.
  },
  {
    slug: "humanoid",
    name: "Humanoid",
    featured: false,
    summary:
      "Responsive web app built from reusable UI components with client-side routing.",
    stack: ["React", "TypeScript", "Vite", "shadcn/ui", "React Query"],
    // Reused from the previous site — confirm these are still current.
    liveUrl: "https://humanoid-vercel.vercel.app/",
    repoUrl: "https://github.com/Isaacog12/Humanoid",
  },
  {
    slug: "weather-app",
    name: "Weather App",
    featured: false,
    summary: "Live weather conditions by city.",
    stack: ["React", "TypeScript", "Tailwind", "OpenWeatherMap"],
    // The weather-app-sigma-two-55.vercel.app URL returns 404, so this is the
    // deployment from the previous site. TODO: confirm it is the current one.
    liveUrl: "https://weather-55.vercel.app/",
    repoUrl: "https://github.com/Isaacog12/Weather-app",
  },
];

export const featuredProjects = projects.filter(
  (project): project is FeaturedProject => project.featured,
);

export const compactProjects = projects.filter(
  (project): project is CompactProject => !project.featured,
);
