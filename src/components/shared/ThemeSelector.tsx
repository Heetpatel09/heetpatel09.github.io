import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";
import { useTheme } from "@/contexts/ThemeContext";
import type { ThemePreference } from "@/types/theme";

const THEME_OPTIONS = [
  { preference: "light", label: "Light", Icon: LuSun },
  { preference: "dark", label: "Dark", Icon: LuMoon },
  { preference: "system", label: "System", Icon: LuMonitor },
] as const satisfies readonly {
  preference: ThemePreference;
  label: string;
  Icon: typeof LuSun;
}[];

const THEME_OPTION_BY_PREFERENCE: Record<ThemePreference, (typeof THEME_OPTIONS)[number]> = {
  light: THEME_OPTIONS[0],
  dark: THEME_OPTIONS[1],
  system: THEME_OPTIONS[2],
};

interface ThemeSelectorProps {
  id: string;
}

export function ThemeSelector({ id }: ThemeSelectorProps) {
  const { preference, setPreference } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const currentOption = THEME_OPTION_BY_PREFERENCE[preference];
  const CurrentIcon = currentOption.Icon;
  const optionsId = `${id}-options`;

  const closeOptions = useCallback((restoreFocus: boolean) => {
    setIsOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      const selectedIndex = THEME_OPTIONS.findIndex((option) => option.preference === preference);
      optionRefs.current[selectedIndex]?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [isOpen, preference]);

  const handleOptionsKeyDown = (event: KeyboardEvent<HTMLFieldSetElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeOptions(true);
      return;
    }

    const currentIndex = optionRefs.current.findIndex(
      (option) => option === document.activeElement,
    );
    let nextIndex = currentIndex;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % THEME_OPTIONS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + THEME_OPTIONS.length) % THEME_OPTIONS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = THEME_OPTIONS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    optionRefs.current[nextIndex]?.focus();
  };

  return (
    <div ref={containerRef} className="theme-selector">
      <button
        ref={triggerRef}
        type="button"
        className="theme-selector-trigger"
        aria-label={`Theme preference: ${currentOption.label}`}
        aria-expanded={isOpen}
        aria-controls={optionsId}
        title={`Theme: ${currentOption.label}`}
        onClick={() => {
          setIsOpen((open) => !open);
        }}
      >
        <CurrentIcon aria-hidden="true" focusable="false" />
      </button>
      <div id={optionsId} className="theme-selector-panel" hidden={!isOpen}>
        <fieldset onKeyDown={handleOptionsKeyDown}>
          <legend>Appearance</legend>
          {THEME_OPTIONS.map(({ preference: option, label, Icon }, index) => (
            <button
              key={option}
              ref={(element) => {
                optionRefs.current[index] = element;
              }}
              type="button"
              className="theme-selector-option"
              aria-pressed={preference === option}
              onClick={() => {
                setPreference(option);
                closeOptions(true);
              }}
            >
              <Icon aria-hidden="true" focusable="false" />
              <span>{label}</span>
            </button>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
