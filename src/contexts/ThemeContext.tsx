import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ResolvedTheme, ThemePreference } from "@/types/theme";
import {
  isThemePreference,
  readStoredThemePreference,
  resolveTheme,
  saveThemePreference,
  subscribeToSystemTheme,
  THEME_STORAGE_KEY,
} from "@/utils/theme";

export interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>("light");
  const [initialized, setInitialized] = useState(false);
  const resolvedTheme = resolveTheme(preference, systemTheme === "dark");

  useEffect(() => {
    setPreferenceState(readStoredThemePreference());
    const unsubscribeFromSystemTheme = subscribeToSystemTheme(setSystemTheme);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) {
        return;
      }

      setPreferenceState(isThemePreference(event.newValue) ? event.newValue : "system");
    };

    window.addEventListener("storage", handleStorage);
    setInitialized(true);

    return () => {
      unsubscribeFromSystemTheme();
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!initialized) {
      return;
    }

    document.documentElement.dataset.theme = resolvedTheme;
  }, [initialized, resolvedTheme]);

  const setPreference = useCallback((nextPreference: ThemePreference) => {
    if (!isThemePreference(nextPreference)) {
      throw new TypeError("Theme preference must be light, dark, or system.");
    }

    setPreferenceState(nextPreference);
    saveThemePreference(nextPreference);
  }, []);

  const contextValue = useMemo(
    () => ({ preference, resolvedTheme, setPreference }),
    [preference, resolvedTheme, setPreference],
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error("useTheme must be used within a ThemeProvider.");
  }

  return context;
}
