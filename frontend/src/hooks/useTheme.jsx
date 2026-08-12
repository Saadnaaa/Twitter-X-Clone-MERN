import { createContext, useContext, useEffect, useState } from "react";

// ─── Theme definitions ───────────────────────────────────────────────
// "light" → no dark class, no data-theme
// "dim"   → dark class + data-theme="dim"  (blue-gray, Twitter Dim style)
// "dark"  → dark class, no data-theme      (pure black)

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(
    () => localStorage.getItem("theme") || "dark"
  );

  // Apply theme to <html> whenever it changes
  useEffect(() => {
    const html = document.documentElement;

    // Remove all theme markers first
    html.classList.remove("dark");
    html.removeAttribute("data-theme");

    if (theme === "light") {
      // nothing — Tailwind's default light mode
    } else if (theme === "dim") {
      html.classList.add("dark");
      html.setAttribute("data-theme", "dim");
    } else {
      // "dark"
      html.classList.add("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme: setThemeState }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
