import type { Dispatch, ReactNode, SetStateAction } from "react";

export type ThemeMode = "light" | "dark";

export type Theme = {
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

export interface ColorsType {
  light: {
    primary: string;
    secondary: string;
  };
  dark: {
    primary: string;
    secondary: string;
  };
}

export type ThemeType = {
  children: ReactNode;
};
