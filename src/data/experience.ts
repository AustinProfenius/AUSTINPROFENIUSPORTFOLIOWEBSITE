export interface ExperienceEntry {
  title: string;
  company: string;
  period: string;
  description: string;
  side: "left" | "right";
}

export const experience: ExperienceEntry[] = [
  {
    title: "Full Stack Software Developer",
    company: "Nuvola AI",
    period: "Apr. 2025 - Present",
    description:
      "Built the web application end-to-end from founder decks, owning UI/UX and shipping a responsive React + Tailwind build. Implemented enterprise authentication using Microsoft Entra External ID with MSAL (OIDC Authorization Code + PKCE) across desktop and web platforms, including secure SSO-style handoff via server-managed sessions.",
    side: "left",
  },
  {
    title: "Front End - Fulfillment",
    company: "Lowe's",
    period: "Oct. 2023 - Aug. 2024",
    description:
      "Managed curbside and in-store pickup operations, streamlining fulfillment workflows and reducing customer wait times through efficient order processing and team coordination.",
    side: "right",
  },
  {
    title: "Controls Electrician Apprentice",
    company: "Providence Building Systems",
    period: "Feb. 2021 - Jan. 2022",
    description:
      "Installed and maintained low-voltage control systems, interpreting electrical blueprints and diagrams to ensure compliance with specifications and safety standards. Developed strong troubleshooting and systematic problem-solving skills.",
    side: "left",
  },
];

export interface EducationEntry {
  degree: string;
  school: string;
  period: string;
  details: string[];
}

export const education: EducationEntry[] = [
  {
    degree: "B.S. Computer Science",
    school: "University of North Carolina at Charlotte",
    period: "Jan. 2022 - Dec. 2025",
    details: [
      "Concentrations in Data Science & Software Engineering",
      "Minor in Mathematics",
      "Cum Laude",
    ],
  },
  {
    degree: "Associate of Science",
    school: "Central Piedmont Community College",
    period: "Jan. 2018 - May 2020",
    details: ["Electrical Systems Technology"],
  },
];

export interface Hobby {
  name: string;
  description: string;
  icon: string;
  color: string;
}

export const hobbies: Hobby[] = [
  {
    name: "Building Things",
    description: "Side projects & prototypes",
    icon: "construction",
    color: "bg-blue-500/20 text-blue-400",
  },
  {
    name: "Fitness",
    description: "Training & staying active",
    icon: "fitness_center",
    color: "bg-green-500/20 text-green-400",
  },
  {
    name: "Problem Solving",
    description: "Hackathons & challenges",
    icon: "emoji_events",
    color: "bg-amber-500/20 text-amber-400",
  },
  {
    name: "Continuous Learning",
    description: "New tools & technologies",
    icon: "school",
    color: "bg-purple-500/20 text-purple-400",
  },
];
