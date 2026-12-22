import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router";
import { LuX } from "react-icons/lu";
import {
  CONTACT_DESTINATION,
  NAVBAR_DESKTOP_MEDIA_QUERY,
  PRIMARY_NAVIGATION,
} from "@/data/navigation";
import type { ActiveSectionId, NavigationLinkHandler, PrimarySectionId } from "@/types/navigation";
import { ResumeAction } from "@/components/shared/ResumeAction";

export type DrawerCloseReason = "dismiss" | "navigation" | "breakpoint";

interface MobileNavigationDrawerProps {
  activeSection: ActiveSectionId | null;
  open: boolean;
  pathname: string;
  onCloseComplete: (reason: DrawerCloseReason) => void;
  onNavigate: NavigationLinkHandler;
  onOpenChange: (open: boolean) => void;
}

function getCurrentValue(
  sectionId: PrimarySectionId | "contact",
  activeSection: ActiveSectionId | null,
  pathname: string,
): "page" | "location" | undefined {
  if (sectionId !== activeSection) {
    return undefined;
  }

  return pathname === "/" ? "location" : "page";
}

export function MobileNavigationDrawer({
  activeSection,
  open,
  pathname,
  onCloseComplete,
  onNavigate,
  onOpenChange,
}: MobileNavigationDrawerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeReasonRef = useRef<DrawerCloseReason>("dismiss");
  const openRef = useRef(open);
  const reduceMotion = useReducedMotion() ?? false;
  openRef.current = open;

  const requestClose = useCallback(
    (reason: DrawerCloseReason) => {
      closeReasonRef.current = reason;
      onOpenChange(false);
    },
    [onOpenChange],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog !== null && !dialog.open) {
      closeReasonRef.current = "dismiss";
      dialog.showModal();
      setIsDialogOpen(true);
      closeButtonRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const desktopQuery = window.matchMedia(NAVBAR_DESKTOP_MEDIA_QUERY);
    const handleBreakpointChange = () => {
      if (desktopQuery.matches && openRef.current) {
        requestClose("breakpoint");
      }
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);
    return () => {
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [requestClose]);

  useEffect(() => {
    if (!isDialogOpen) {
      return;
    }

    const body = document.body;
    const root = document.documentElement;
    const scrollPosition = window.scrollY;
    const previousBodyStyles = {
      left: body.style.left,
      overflow: body.style.overflow,
      position: body.style.position,
      right: body.style.right,
      top: body.style.top,
      width: body.style.width,
    };
    const previousRootOverflow = root.style.overflow;

    root.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${String(scrollPosition)}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousRootOverflow;
      body.style.left = previousBodyStyles.left;
      body.style.overflow = previousBodyStyles.overflow;
      body.style.position = previousBodyStyles.position;
      body.style.right = previousBodyStyles.right;
      body.style.top = previousBodyStyles.top;
      body.style.width = previousBodyStyles.width;
      window.scrollTo({ top: scrollPosition, behavior: "instant" });
    };
  }, [isDialogOpen]);

  const finishClose = () => {
    if (openRef.current) {
      return;
    }

    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setIsDialogOpen(false);

    const reason = closeReasonRef.current;
    closeReasonRef.current = "dismiss";
    onCloseComplete(reason);
  };

  return (
    <dialog
      ref={dialogRef}
      id="mobile-navigation-drawer"
      className="mobile-navigation-dialog"
      aria-labelledby="mobile-navigation-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          requestClose("dismiss");
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        requestClose("dismiss");
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          requestClose("dismiss");
        }
      }}
    >
      <AnimatePresence onExitComplete={finishClose}>
        {open && (
          <motion.div
            key="mobile-navigation-panel"
            className="mobile-navigation-panel"
            initial={{ x: reduceMotion ? 0 : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: reduceMotion ? 0 : "100%" }}
            transition={{
              duration: reduceMotion ? 0 : 0.26,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="mobile-navigation-heading">
              <h2 id="mobile-navigation-title">Navigation</h2>
              <button
                ref={closeButtonRef}
                type="button"
                className="drawer-close-button"
                aria-label="Close navigation"
                onClick={() => {
                  requestClose("dismiss");
                }}
              >
                <LuX aria-hidden="true" focusable="false" />
              </button>
            </div>

            <nav className="mobile-navigation-links" aria-label="Primary navigation">
              {PRIMARY_NAVIGATION.map((item) => (
                <Link
                  key={item.sectionId}
                  to={item.destination}
                  className="drawer-navigation-link"
                  aria-current={getCurrentValue(item.sectionId, activeSection, pathname)}
                  onClick={(event) => {
                    if (onNavigate(event, item.sectionId, true)) {
                      requestClose("navigation");
                    }
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="drawer-actions">
              <ResumeAction placement="drawer" />
              <Link
                to={CONTACT_DESTINATION}
                className="navbar-contact drawer-contact"
                aria-current={getCurrentValue("contact", activeSection, pathname)}
                onClick={(event) => {
                  if (onNavigate(event, "contact", true)) {
                    requestClose("navigation");
                  }
                }}
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
