import type { ReactNode } from "react";

export interface ProjectLink {
  link: string;
  caption: string;
  logo: ReactNode;
}

export interface Project {
  title: string;
  thumbnail: string;
  tech: string[];
  description: string;
  icon: ReactNode;
  link?: ProjectLink[];
}
