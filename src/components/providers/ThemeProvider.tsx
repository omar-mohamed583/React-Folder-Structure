import { useState, type ReactNode, useEffect } from "react";
import { ThemeContext, type ThemeMode } from "../../context/ThemeContext";

type ThemeType = {
  children: ReactNode;
};

export default function ThemeProvider({ children }: ThemeType) {
  const [theme, setTheme] = useState<ThemeMode>("light");

  const colors = {
    light: {
      primary: "#e3e3e7",
      secondary: "#d4d4d8"
    },
    dark: {
      primary: "#71717b",
      secondary: "#27272a",
    },
  };

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}
