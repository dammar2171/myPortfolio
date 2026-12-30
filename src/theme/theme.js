import { createContext, useContext } from "react";

export const THEME_STORAGE_KEY = "portfolio-theme";
export const ThemeContext = createContext(null);

export function getSystemTheme() {
  if (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
  ) {
    return "light";
  }
  return "dark";
}

export function getSavedTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "dark" || saved === "light" ? saved : null;
  } catch {
    return null;
  }
}

export function getInitialTheme() {
  if (typeof window === "undefined") return "dark";

  const appliedTheme = document.documentElement.getAttribute("data-theme");
  if (appliedTheme === "dark" || appliedTheme === "light") {
    return appliedTheme;
  }

  return getSavedTheme() || getSystemTheme();
}

export function saveTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // localStorage unavailable
  }
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
