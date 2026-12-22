import { Link } from "react-router";
import { PRIMARY_NAVIGATION } from "@/data/navigation";
import type { ActiveSectionId, NavigationLinkHandler, PrimarySectionId } from "@/types/navigation";

interface DesktopNavigationProps {
  activeSection: ActiveSectionId | null;
  pathname: string;
  onNavigate: NavigationLinkHandler;
}

function getCurrentValue(
  sectionId: PrimarySectionId,
  activeSection: ActiveSectionId | null,
  pathname: string,
): "page" | "location" | undefined {
  if (sectionId !== activeSection) {
    return undefined;
  }

  return pathname === "/" ? "location" : "page";
}

export function DesktopNavigation({ activeSection, pathname, onNavigate }: DesktopNavigationProps) {
  return (
    <nav className="desktop-navigation" aria-label="Primary navigation">
      {PRIMARY_NAVIGATION.map((item) => (
        <Link
          key={item.sectionId}
          to={item.destination}
          className="navbar-link"
          aria-current={getCurrentValue(item.sectionId, activeSection, pathname)}
          onClick={(event) => onNavigate(event, item.sectionId, false)}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
