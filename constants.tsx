import { 
  Code2, 
  Database, 
  Globe, 
  Layout, 
  Server, 
  Smartphone, 
  Terminal, 
  Cpu,
  Github,
  Linkedin,
  Instagram,
  MessageCircle
} from "lucide-react";
import { Project, Skill, SocialLink } from "./types";

export const SKILLS: Skill[] = [
  { name: "React", icon: Code2, color: "text-cyan-400" },
  { name: "TypeScript", icon: Terminal, color: "text-blue-500" },
  { name: "Node.js", icon: Server, color: "text-green-500" },
  { name: "Python", icon: Code2, color: "text-yellow-400" },
  { name: "SQL", icon: Database, color: "text-purple-400" },
  { name: "Tailwind CSS", icon: Layout, color: "text-teal-400" },
  { name: "Desarrollo Web", icon: Globe, color: "text-indigo-400" },
  { name: "Sistemas", icon: Cpu, color: "text-rose-400" },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Tech",
    description: "Plataforma completa de comercio electrónico con carrito de compras, pasarela de pagos y panel de administración.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    link: "#"
  },
  {
    id: 2,
    title: "Dashboard Analítico",
    description: "Panel de control para visualización de datos en tiempo real, diseñado para la gestión de recursos empresariales.",
    technologies: ["Python", "Django", "D3.js", "PostgreSQL"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    link: "#"
  },
  {
    id: 3,
    title: "App de Gestión de Tareas",
    description: "Aplicación web progresiva (PWA) para la organización personal y colaboración en equipos pequeños.",
    technologies: ["React", "TypeScript", "Firebase", "Tailwind"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    link: "#"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com", icon: Github, color: "hover:text-white" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: Linkedin, color: "hover:text-blue-500" },
  { name: "Instagram", url: "https://instagram.com", icon: Instagram, color: "hover:text-pink-500" },
  { name: "WhatsApp", url: "https://whatsapp.com", icon: MessageCircle, color: "hover:text-green-500" }
];