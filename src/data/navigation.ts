import type { ActiveSectionId, NavigationItem } from "@/types/navigation";

export const PRIMARY_NAVIGATION = [
  { label: "Home", sectionId: "home", destination: "/#home", route: "/" },
  { label: "About", sectionId: "about", destination: "/#about", route: "/about" },
  { label: "Journey", sectionId: "journey", destination: "/#journey", route: "/journey" },
  { label: "Projects", sectionId: "projects", destination: "/#projects", route: "/projects" },
  { label: "Skills", sectionId: "skills", destination: "/#skills", route: "/skills" },
  {
    label: "Credentials",
    sectionId: "credentials",
    destination: "/#credentials",
    route: "/credentials",
  },
  { label: "Explore", sectionId: "explore", destination: "/#explore", route: "/explore" },
] as const satisfies readonly NavigationItem[];

export const HOME_SECTION_IDS: readonly ActiveSectionId[] = [
  "home",
  "about",
  "journey",
  "projects",
  "skills",
  "credentials",
  "explore",
  "contact",
];

export const CONTACT_DESTINATION = "/#contact";
export const NAVBAR_DESKTOP_MEDIA_QUERY = "(min-width: 72rem)";

export function getSectionForRoute(pathname: string): ActiveSectionId | null {
  if (pathname.startsWith("/projects/")) {
    return "projects";
  }

  const routeItem = PRIMARY_NAVIGATION.find((item) => item.route === pathname);
  return routeItem?.sectionId ?? null;
}
