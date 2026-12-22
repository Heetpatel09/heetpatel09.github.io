import type { SiteMetadata } from "@/types/site";

// package.json intentionally has no release version while the workshop is in
// development. Keep the footer indicator truthful until a release version is set.
const WORKSHOP_VERSION = "development";

export const SITE_METADATA = {
  name: "The Open Workshop",
  version: WORKSHOP_VERSION,
  hero: {
    greeting: "Hello, I'm",
    name: "Heet Patel",
    headline: "Solving problems. Building together.",
    introduction:
      "I'm an Artificial Intelligence and Data Science engineering student with a passion for analytical problem-solving, building practical systems and exploring how data and technology can create meaningful solutions.",
    actions: [
      { label: "Explore my work", href: "/#projects", variant: "primary" },
      { label: "Let's connect", href: "/#contact", variant: "secondary" },
      { label: "Discover more", href: "/#about", variant: "text" },
    ],
    metadata: ["B.Tech AI & DS", "Class of 2028", "Open to internships"],
    nexus: [
      {
        id: "data",
        label: "Data",
        description: "Understanding information, identifying patterns and deriving insights.",
      },
      {
        id: "intelligence",
        label: "Intelligence",
        description: "Exploring artificial intelligence, machine learning and intelligent systems.",
      },
      {
        id: "systems",
        label: "Systems",
        description: "Building practical, structured and maintainable software systems.",
      },
      {
        id: "collaboration",
        label: "Collaboration",
        description: "Sharing knowledge, combining strengths and building together.",
      },
      {
        id: "logic",
        label: "Logic",
        description: "Breaking down complex problems through analytical reasoning.",
      },
      {
        id: "code",
        label: "Code",
        description: "Transforming ideas and algorithms into working solutions.",
      },
    ],
  },
  contact: {
    github: "https://github.com/Heetpatel09",
    linkedin: "https://www.linkedin.com/in/heet-d-patel",
    email: "mailto:heetpatel1896@gmail.com",
  },
} as const satisfies SiteMetadata;
