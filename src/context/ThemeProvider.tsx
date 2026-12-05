import { useEffect, useState } from "react";
import { ThemeContext } from "./theme-context";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    localStorage.setItem("theme", theme);
    root.classList.add("no-transition");
    void root.offsetWidth;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    void root.offsetWidth;
    requestAnimationFrame(() => {
      root.classList.remove("no-transition");
    });
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
