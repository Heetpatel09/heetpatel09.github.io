import type { ResolvedTheme, ThemePreference } from "@/types/theme";

export const THEME_STORAGE_KEY = "the-open-workshop:theme";
export const SYSTEM_COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)";

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

export function resolveTheme(
  preference: ThemePreference,
  systemPrefersDark: boolean,
): ResolvedTheme {
  if (preference === "system") {
    return systemPrefersDark ? "dark" : "light";
  }

  return preference;
}

export function readStoredThemePreference(): ThemePreference {
  if (typeof window === "undefined") {
    return "system";
  }

  try {
    const storedPreference = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(storedPreference) ? storedPreference : "system";
  } catch (error) {
    console.warn("Unable to read the saved theme preference; using System.", error);
    return "system";
  }
}

export function saveThemePreference(preference: ThemePreference): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch (error) {
    console.warn("Unable to persist the theme preference for future visits.", error);
  }
}

export function subscribeToSystemTheme(onChange: (theme: ResolvedTheme) => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  let mediaQuery: MediaQueryList;
  try {
    mediaQuery = window.matchMedia(SYSTEM_COLOR_SCHEME_QUERY);
  } catch (error) {
    console.warn("Unable to read the system color scheme; using Light.", error);
    onChange("light");
    return () => {};
  }

  const handleChange = (event: MediaQueryListEvent) => {
    onChange(event.matches ? "dark" : "light");
  };

  onChange(mediaQuery.matches ? "dark" : "light");

  try {
    mediaQuery.addEventListener("change", handleChange);
  } catch (error) {
    console.warn("Unable to subscribe to system color-scheme changes.", error);
    return () => {};
  }

  return () => {
    mediaQuery.removeEventListener("change", handleChange);
  };
}

export const themeInitializationScript = `(() => {
  let preference = "system";
  try {
    const stored = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    if (stored === "light" || stored === "dark" || stored === "system") {
      preference = stored;
    }
  } catch (error) {
    console.warn("Unable to read the saved theme preference; using System.", error);
  }

  let systemPrefersDark = false;
  try {
    systemPrefersDark = window.matchMedia("${SYSTEM_COLOR_SCHEME_QUERY}").matches;
  } catch (error) {
    console.warn("Unable to read the system color scheme; using Light.", error);
  }

  const resolvedTheme =
    preference === "dark" || (preference === "system" && systemPrefersDark)
      ? "dark"
      : "light";
  document.documentElement.dataset.theme = resolvedTheme;
})();`;
