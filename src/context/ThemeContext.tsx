import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
  theme: "light",
  setTheme: (_theme: "light" | "dark") => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") as
      | "light"
      | "dark"
      | null;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
    const appliedTheme = storedTheme || systemTheme;
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(appliedTheme);
    setTheme(appliedTheme);
    const root = document.documentElement;
    root.classList.add("no-transition");
    root.classList.remove("light", "dark");
    root.classList.add(appliedTheme);
    requestAnimationFrame(() => {
      root.classList.remove("no-transition");
    });
  }, []);

  const updateTheme = (newTheme: "light" | "dark") => {
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(newTheme);
    setTheme(newTheme);
    const root = document.documentElement;
    root.classList.add("no-transition");
    root.classList.remove("light", "dark");
    root.classList.add(newTheme);
    requestAnimationFrame(() => {
      root.classList.remove("no-transition");
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme: updateTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeSwitcher = () => useContext(ThemeContext);
