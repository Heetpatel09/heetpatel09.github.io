import type { MouseEvent } from "react";

export type PrimarySectionId =
  "home" | "about" | "journey" | "projects" | "skills" | "credentials" | "explore";

export type ActiveSectionId = PrimarySectionId | "contact";
export type HomeSectionId = ActiveSectionId;

export interface NavigationItem {
  label: string;
  sectionId: PrimarySectionId;
  destination: string;
  route: string;
}

export type NavigationLinkHandler = (
  event: MouseEvent<HTMLAnchorElement>,
  sectionId: ActiveSectionId,
  fromDrawer: boolean,
) => boolean;
