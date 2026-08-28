import { useState } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import type { ThemeMode, ThemeType } from "@/types/Theme.types";

export default function ThemeProvider({ children }: ThemeType) {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  const colors = {
    light: {
      primary: "#e3e3e7",
      secondary: "#c5c5c5",
    },
    dark: {
      primary: "#71717b",
      secondary: "#27272a",
    },
  };

  return (
    <ThemeContext value={{ theme, setTheme, colors }}>
      {children}
    </ThemeContext>
  );
}
