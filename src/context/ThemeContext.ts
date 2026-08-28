import type { Theme } from "@/types/Theme.types";
import {
  createContext,
  useContext,
} from "react";

export const ThemeContext = createContext<Theme | null>(null);

export default function useTheme(): Theme {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
