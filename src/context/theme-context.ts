import { createContext } from "react";
type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);
