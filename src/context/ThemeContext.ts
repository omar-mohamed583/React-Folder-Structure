import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";

export type ThemeMode = "light" | "dark";

type Theme = {
  theme: ThemeMode;
  setTheme: Dispatch<SetStateAction<ThemeMode>>;
  colors: {
    light: {
      primary: string;
      secondary: string;
    };
    dark: {
      primary: string;
      secondary: string;
    };
  };
};

export const ThemeContext = createContext<Theme | null>(null);

export default function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
