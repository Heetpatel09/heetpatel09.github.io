import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { getSectionForRoute, HOME_SECTION_IDS } from "@/data/navigation";
import type { ActiveSectionId } from "@/types/navigation";

export function useActiveSection(): ActiveSectionId | null {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState<ActiveSectionId | null>(
    () => getSectionForRoute(location.pathname) ?? "home",
  );

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection(getSectionForRoute(location.pathname));
      return;
    }

    const sections = HOME_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section instanceof HTMLElement,
    );

    if (sections.length === 0) {
      setActiveSection("home");
      return;
    }

    let frame: number | null = null;
    const updateActiveSection = () => {
      frame = null;

      const scrollPosition = window.scrollY;
      if (scrollPosition <= 1) {
        setActiveSection("home");
        return;
      }

      const headerHeight = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 76;
      const activationLine = headerHeight + 40;
      if (window.innerHeight + scrollPosition >= document.documentElement.scrollHeight - 2) {
        const hashSectionId = HOME_SECTION_IDS.find((id) => id === location.hash.slice(1));
        const hashSection =
          hashSectionId === undefined
            ? undefined
            : sections.find((section) => section.id === hashSectionId);
        const hashSectionBounds = hashSection?.getBoundingClientRect();

        if (
          hashSectionId !== undefined &&
          hashSectionBounds !== undefined &&
          hashSectionBounds.bottom > headerHeight &&
          hashSectionBounds.top < window.innerHeight
        ) {
          setActiveSection(hashSectionId);
          return;
        }

        setActiveSection("contact");
        return;
      }

      const currentSection = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= activationLine && bounds.bottom > activationLine;
      });

      if (currentSection !== undefined) {
        setActiveSection(currentSection.id as ActiveSectionId);
        return;
      }

      const nextSection = sections.find(
        (section) => section.getBoundingClientRect().bottom > activationLine,
      );
      setActiveSection((nextSection?.id as ActiveSectionId | undefined) ?? "contact");
    };

    const scheduleUpdate = () => {
      if (frame === null) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    const observer = new IntersectionObserver(scheduleUpdate, {
      rootMargin: "-100px 0px -65% 0px",
      threshold: [0, 0.01],
    });

    sections.forEach((section) => {
      observer.observe(section);
    });
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [location.hash, location.pathname]);

  if (location.pathname !== "/") {
    return getSectionForRoute(location.pathname);
  }

  return activeSection;
}
