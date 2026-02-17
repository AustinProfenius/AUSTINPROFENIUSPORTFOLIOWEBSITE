export const CDN_BASE = "https://pub-e75e9207d1e940109c75bf709eee7fd4.r2.dev";

export const SITE = {
  name: "Austin Profenius",
  title: "Austin Profenius | Developer Portfolio",
  description:
    "Full-stack software developer specializing in web applications, mobile experiences, and data-driven solutions. B.S. Computer Science from UNC Charlotte.",
  url: "https://austinprofenius.dev",
  github: "https://github.com/AustinProfenius",
  linkedin: "https://www.linkedin.com/in/austin-profenius",
  email: "austin.j.profenius@gmail.com",
} as const;

export const NAV_ITEMS = [
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/about" },
  { label: "Archive", href: "/archive" },
] as const;

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: SITE.github,
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: SITE.linkedin,
    icon: "linkedin",
  },
] as const;

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Swift: "#F05138",
  Java: "#b07219",
  "C++": "#f34b7d",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Jupyter: "#DA5B0B",
};
