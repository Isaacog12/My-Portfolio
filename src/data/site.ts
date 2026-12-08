/**
 * Identity, links and skills — edit here, never in the components.
 */

export const site = {
  name: "Ogbomo Isaac",
  shortName: "Tife",
  role: "Full-stack developer",
  location: "Nigeria",
  statement: "Full-stack developer building products for the Nigerian market.",
  stackLine:
    "I build with React, TypeScript, Supabase and Tailwind — from the database schema to the shipped interface.",
  email: "isaacnerds@gmail.com",
  github: "https://github.com/Isaacog12",
  // TODO: add your LinkedIn profile URL, e.g. "https://www.linkedin.com/in/your-handle".
  // The link is hidden while this is empty.
  linkedin: "https://ng.linkedin.com/in/isaac-ogbomo-9986163ab",
  // Replace the file in public/ to update the downloadable CV.
  cvUrl: "/Ogbomo-Isaac-CV.pdf",
  cvFileName: "Ogbomo-Isaac-CV.pdf",
  // Domain taken from the CV in public/. TODO: confirm this is where the site is deployed; it is used in index.html, robots.txt and sitemap.xml.
  url: "https://tife-99.vercel.app",
} as const;

export type SkillGroup = {
  area: string;
  items: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    area: "Frontend",
    items: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Router/Query/Start",
    ],
  },
  {
    area: "Backend and data",
    items: ["Supabase", "PostgreSQL/PostGIS", "Express", "Prisma", "SQLite"],
  },
  {
    area: "Web3",
    items: ["Solidity", "Hardhat", "IPFS", "MetaMask"],
  },
  {
    area: "Integrations and deploy",
    items: [
      "Paystack-style payment flows",
      "Google Gemini API",
      "Vercel",
      "Render",
    ],
  },
];
