export interface Project {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly summary: string;
  readonly status: "In development" | "Prototype" | "Planning";
  readonly category: "Web systems" | "Data" | "Operations";
  readonly technologies: readonly string[];
  readonly teamContext: string;
  readonly problem: string;
  readonly solution: string;
  readonly features: readonly string[];
  readonly contributions: readonly string[];
  readonly outcomes?: readonly string[];
  readonly challenges?: readonly string[];
}

export const projects = [
  {
    id: "timewise", title: "TimeWise", slug: "timewise", status: "In development", category: "Web systems",
    summary: "Smart timetable scheduling for academic coordination.",
    teamContext: "Five-member team project developed over approximately six months.",
    problem: "Academic scheduling needs to account for classroom and faculty conflicts while keeping records coordinated.",
    solution: "A practical scheduling system supporting centralized records, attendance and real-time updates.",
    features: ["Academic scheduling", "Classroom and faculty conflict handling", "Attendance", "Centralized records", "Real-time updates"],
    technologies: ["React", "Firebase Authentication", "Firestore"],
    contributions: ["Core admin, faculty and student functionality", "Scheduling workflows", "Team coordination"],
    outcomes: ["Honorary Mention Award at university Tech Expo"],
    challenges: ["AI test generation using Genkit was under development and is not presented as completed."],
  },
  {
    id: "transitops", title: "TransitOps", slug: "transitops", status: "Prototype", category: "Operations",
    summary: "A smart transport operations prototype for a rapid Odoo hackathon.",
    teamContext: "Four-member team prototype created during a one-day Odoo hackathon.",
    problem: "Transport operations involve connected fleet, driver, dispatch, maintenance, fuel and expense workflows.",
    solution: "A prototype that brings these operational concerns into structured management workflows.",
    features: ["Fleet, driver and dispatch management", "Maintenance, fuel and expense management", "Assignment rules and status transitions", "Fuel-efficiency and cost-reporting workflows"],
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    contributions: ["Express REST APIs", "MongoDB models", "Assignment rules and status transitions", "Fuel-efficiency and cost-reporting workflows"],
    challenges: ["A one-day prototype, not a production platform."],
  },
  {
    id: "marketpulse", title: "MarketPulse", slug: "marketpulse", status: "Planning", category: "Data",
    summary: "A planned B2B intelligence platform for relationship and lead workflows.",
    teamContext: "Solo project in the planning stage.",
    problem: "B2B teams need connected visibility across company, contact, lead and activity information.",
    solution: "A proposed platform for company/contact/lead management, activity tracking, intent scoring, campaigns, analytics and notifications.",
    features: ["Company, contact and lead management", "Activity tracking and intent scoring", "Campaigns, analytics and notifications"],
    technologies: ["React", "Tailwind CSS", "Chart.js", "Node.js", "Express", "MongoDB", "JWT", "Socket.IO"],
    contributions: ["Planning the product scope and proposed technical direction"],
    challenges: ["Planned functionality only; no implementation outcomes are claimed."],
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof projects)[number]["slug"];

export function findProjectBySlug(slug: string | undefined): Project | undefined {
  if (slug === undefined) {
    return undefined;
  }

  return projects.find((project) => project.slug === slug);
}

export const projectPreRenderPaths: readonly string[] = projects.map(
  (project) => `/projects/${project.slug}`,
);
