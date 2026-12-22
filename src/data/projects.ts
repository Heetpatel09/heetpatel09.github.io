export interface Project {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
}

export const projects = [
  { id: "timewise", title: "TimeWise", slug: "timewise" },
  { id: "transitops", title: "TransitOps", slug: "transitops" },
  { id: "marketpulse", title: "MarketPulse", slug: "marketpulse" },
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
