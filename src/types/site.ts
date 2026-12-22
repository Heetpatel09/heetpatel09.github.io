export interface HeroAction {
  label: string;
  href: `/#${string}`;
  variant: "primary" | "secondary" | "text";
}

export interface NexusNode {
  id: "data" | "intelligence" | "systems" | "collaboration" | "logic" | "code";
  label: string;
  description: string;
}

export interface HeroContent {
  greeting: string;
  name: string;
  headline: string;
  introduction: string;
  actions: readonly HeroAction[];
  metadata: readonly string[];
  nexus: readonly NexusNode[];
}

export interface SiteMetadata {
  name: string;
  version: string;
  hero: HeroContent;
  contact: {
    github: `https://${string}`;
    linkedin: `https://${string}`;
    email: `mailto:${string}`;
  };
}
