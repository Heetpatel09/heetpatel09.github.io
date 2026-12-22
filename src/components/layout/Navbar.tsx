import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { LuMenu } from "react-icons/lu";
import { Container } from "@/components/layout/Container";
import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import {
  MobileNavigationDrawer,
  type DrawerCloseReason,
} from "@/components/layout/MobileNavigationDrawer";
import { NavbarBrand } from "@/components/layout/NavbarBrand";
import { ResumeAction } from "@/components/shared/ResumeAction";
import { ThemeSelector } from "@/components/shared/ThemeSelector";
import { CONTACT_DESTINATION } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import type { ActiveSectionId, HomeSectionId, NavigationLinkHandler } from "@/types/navigation";

function scrollToSection(sectionId: HomeSectionId, moveFocus = false) {
  const section = document.getElementById(sectionId);
  if (section === null) {
    return;
  }

  if (moveFocus) {
    section.focus({ preventScroll: true });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
}

function getCurrentValue(
  sectionId: ActiveSectionId,
  activeSection: ActiveSectionId | null,
  pathname: string,
): "page" | "location" | undefined {
  if (sectionId !== activeSection) {
    return undefined;
  }

  return pathname === "/" ? "location" : "page";
}

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = useActiveSection();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pendingDesktopAnchor = useRef<HomeSectionId | null>(null);
  const pendingDrawerAnchor = useRef<HomeSectionId | null>(null);
  const previousLocationKey = useRef(location.key);

  useEffect(() => {
    let frame: number | null = null;
    const updateScrollState = () => {
      if (frame !== null) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = null;
        const scrollPosition = window.scrollY;
        setIsScrolled((currentlyScrolled) =>
          currentlyScrolled ? scrollPosition > 24 : scrollPosition >= 36,
        );
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    if (
      previousLocationKey.current !== location.key &&
      isDrawerOpen &&
      pendingDrawerAnchor.current === null
    ) {
      setIsDrawerOpen(false);
    }

    previousLocationKey.current = location.key;
  }, [isDrawerOpen, location.key]);

  const handleNavigation: NavigationLinkHandler = useCallback(
    (event, sectionId, fromDrawer) => {
      const anchor = event.currentTarget;
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        (anchor.target !== "" && anchor.target !== "_self")
      ) {
        return false;
      }

      event.preventDefault();
      const isSameDestination = location.pathname === "/" && location.hash === `#${sectionId}`;

      if (fromDrawer) {
        pendingDrawerAnchor.current = sectionId;
        if (!isSameDestination) {
          void navigate(`/#${sectionId}`, { preventScrollReset: true });
        }
        return true;
      }

      if (isSameDestination) {
        scrollToSection(sectionId);
      } else {
        pendingDesktopAnchor.current = sectionId;
        void navigate(`/#${sectionId}`, { preventScrollReset: true });
      }

      return true;
    },
    [location.hash, location.pathname, navigate],
  );

  useEffect(() => {
    const sectionId = pendingDesktopAnchor.current;
    if (sectionId === null || location.pathname !== "/" || location.hash !== `#${sectionId}`) {
      return;
    }

    pendingDesktopAnchor.current = null;
    const frame = window.requestAnimationFrame(() => {
      scrollToSection(sectionId);
    });
    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [location.hash, location.pathname]);

  const handleDrawerCloseComplete = useCallback((reason: DrawerCloseReason) => {
    if (reason === "navigation") {
      const sectionId = pendingDrawerAnchor.current;
      pendingDrawerAnchor.current = null;
      if (sectionId !== null) {
        window.requestAnimationFrame(() => {
          scrollToSection(sectionId, true);
        });
      }
    } else if (reason === "breakpoint") {
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(".desktop-navigation a")?.focus();
      });
    }
  }, []);

  return (
    <>
      <header className="site-header" data-scrolled={isScrolled ? "true" : undefined}>
        <Container className="navbar-container">
          <div className="navbar-row">
            <NavbarBrand onNavigate={handleNavigation} />
            <DesktopNavigation
              activeSection={activeSection}
              pathname={location.pathname}
              onNavigate={handleNavigation}
            />
            <div className="navbar-desktop-actions">
              <ResumeAction placement="desktop" />
              <Link
                to={CONTACT_DESTINATION}
                className="navbar-contact"
                aria-current={getCurrentValue("contact", activeSection, location.pathname)}
                onClick={(event) => handleNavigation(event, "contact", false)}
              >
                Contact
              </Link>
              <ThemeSelector id="desktop-theme" />
            </div>
            <div className="navbar-mobile-actions">
              <ThemeSelector id="compact-theme" />
              <button
                type="button"
                className="mobile-navigation-trigger"
                aria-label="Open navigation"
                aria-expanded={isDrawerOpen}
                aria-controls="mobile-navigation-drawer"
                onClick={() => {
                  setIsDrawerOpen(true);
                }}
              >
                <span className="sr-only">Open navigation</span>
                <LuMenu aria-hidden="true" focusable="false" />
              </button>
            </div>
          </div>
        </Container>
      </header>
      <MobileNavigationDrawer
        activeSection={activeSection}
        open={isDrawerOpen}
        pathname={location.pathname}
        onCloseComplete={handleDrawerCloseComplete}
        onNavigate={handleNavigation}
        onOpenChange={setIsDrawerOpen}
      />
    </>
  );
}
