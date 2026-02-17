export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: Skill[];
  color: string;
  gridClass: string;
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "code",
    description:
      "Building responsive, performant interfaces with modern frameworks and design systems.",
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "JavaScript / TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Swift / UIKit", level: 70 },
    ],
    color: "text-primary",
    gridClass: "col-span-2 row-span-2",
  },
  {
    title: "Backend",
    icon: "dns",
    description: "Server-side development, APIs, and database architecture.",
    skills: [
      { name: "Node.js / Express", level: 85 },
      { name: "Python / Flask", level: 80 },
      { name: "SQL / PostgreSQL", level: 80 },
      { name: "MongoDB", level: 75 },
    ],
    color: "text-green-400",
    gridClass: "col-span-1 row-span-2",
  },
  {
    title: "Cloud & Auth",
    icon: "cloud",
    description: "Cloud platforms, authentication, and deployment.",
    skills: [
      { name: "Firebase", level: 75 },
      { name: "Supabase", level: 80 },
      { name: "Neon", level: 75 },
      { name: "Azure / Entra ID", level: 70 },
      { name: "GCP / Vertex AI", level: 70 },
      { name: "Vercel / Render", level: 80 },
    ],
    color: "text-orange-400",
    gridClass: "col-span-1 row-span-1",
  },
  {
    title: "Tools & Workflow",
    icon: "build",
    description: "Development tools and design collaboration.",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Figma", level: 75 },
      { name: "Postman", level: 80 },
    ],
    color: "text-purple-400",
    gridClass: "col-span-1 row-span-1",
  },
];
