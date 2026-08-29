import type { ReactNode } from "react";

export interface CardContent {
  id: string;
  title: string;
  description: string;
  imageUrl? : '';
  children: ReactNode;
}