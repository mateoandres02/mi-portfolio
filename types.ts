import { LucideIcon } from "lucide-react";
import { IconType } from "react-icons";

export interface Skill {
  name: string;
  icon: LucideIcon | IconType;
  color: string;
  descripcion: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  link: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
  color: string;
}