import type { ReactNode } from "react";

export interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant: string;
  disabled?: boolean;
}
