import { Link } from "react-router";
import type { NavigationLinkHandler } from "@/types/navigation";

interface NavbarBrandProps {
  onNavigate: NavigationLinkHandler;
}

export function NavbarBrand({ onNavigate }: NavbarBrandProps) {
  return (
    <Link
      className="navbar-brand"
      to="/#home"
      aria-label="Heet Patel — The Open Workshop home"
      onClick={(event) => onNavigate(event, "home", false)}
    >
      <span className="navbar-monogram" aria-hidden="true">
        HP
      </span>
      <span className="navbar-brand-copy">
        <span className="navbar-brand-name">Heet Patel</span>
        <span className="navbar-brand-secondary">The Open Workshop</span>
      </span>
    </Link>
  );
}
