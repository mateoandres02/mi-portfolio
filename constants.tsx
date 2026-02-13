import { 
  Database, 
  Globe, 
  Cpu,
  Github,
  Linkedin,
  NotepadText,
  BookOpenCheck,
} from "lucide-react";
import { SiReact, SiGit , SiTypescript, SiWhatsapp, SiJavascript, SiTurso , SiNodedotjs, SiCss3, SiBootstrap, SiTailwindcss, SiExpress, SiMysql, SiVite, SiPython, SiVercel   } from "react-icons/si";
import { Project, Skill, SocialLink } from "./types";

export const SKILLS: Skill[] = [
  { name: "Diseño de Sistemas", icon: BookOpenCheck, color: "text-blue-500", descripcion: "Arquitectura y diseño de soluciones escalables" },
  { name: "Analisis de Requerimientos", icon: NotepadText, color: "text-indigo-400", descripcion: "Levantamiento y análisis de necesidades del cliente" },
  { name: "Bases de datos", icon: Database, color: "text-green-500", descripcion: "Diseño y optimización de bases de datos" },
  { name: "Gestion de Hardware", icon: Cpu, color: "text-rose-400", descripcion: "Mantenimiento y gestión de infraestructura física" },
  { name: "React", icon: SiReact, color: "text-cyan-100", descripcion: "Librería para construir aplicaciones y paginas web reactivas" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-500", descripcion: "Lenguaje tipado para mayor robustez" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-teal-400", descripcion: "Framework CSS utility-first para diseños modernos" },
  { name: "Express", icon: SiExpress, color: "text-gray-400", descripcion: "Framework para crear APIs con Node.js" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-500", descripcion: "Entorno de ejecución JavaScript del lado del servidor" },
  { name: "Javascript", icon: SiJavascript, color: "text-yellow-400", descripcion: "Lenguaje de programación web esencial" },
  { name: "MySQL", icon: SiMysql, color: "text-purple-400", descripcion: "Lenguaje de consulta y gestión de bases de datos relacionales" },
  { name: "CSS", icon: SiCss3, color: "text-teal-400", descripcion: "Estilos y diseño visual de aplicaciones web" },
  { name: "Bootstrap", icon: SiBootstrap, color: "text-purple-400", descripcion: "Framework CSS para diseño responsive rápido" },
  { name: "Vite", icon: SiVite , color: "text-red-500", descripcion: "Builder para proyectos frontend modernos" },
  { name: "Turso", icon: SiTurso, color: "text-yellow-400", descripcion: "Base de datos SQLite" },
  { name: "Drizzle", icon: Database, color: "text-blue-500", descripcion: "ORM TypeScript-first ligero y performante" },
  { name: "Vercel", icon: SiVercel, color: "text-blue-500", descripcion: "Plataforma de despliegue y hosting optimizada" },
  { name: "Git", icon: SiGit, color: "text-red-400", descripcion: "Control de versionado para proyectos" },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "BoaVida | Centro Integral de Salud",
    description: "Landing page para el Centro Integral de Salud BoaVida, con diseño responsivo y funcionalidad para contactar con el centro.",
    technologies: ["React", "TypeScript", "Tailwind", "Vite", "Vercel"],
    imageUrl: "/image.png",
    demoType: "external",
    link: "https://boavidaweb.vercel.app/",
  },
  {
    id: 2,
    title: "Vitaly | Sistema de Gestión de Salud",
    description: "Sistema de gestión para centros de salud, con funcionalidades completas para pacientes, turnos, empleados, cobros y mas.",
    technologies: ["React", "Express", "Node.js", "MySQL", "Vite", "Vercel", "Drizzle", "Turso", "Bootstrap"],
    imageUrl: "/vitaly-demo.jpeg",
    demoType: "video",
    videoUrl: "https://res.cloudinary.com/dtrehgd6b/video/upload/v1770658247/demo-vitaly_yeuunm.mp4",
  },
  {
    id: 3,
    title: "Invasion | Sistema de Gestión para Barberías",
    description: "Sistema de gestión para barberías, con funcionalidades completas para clientes, empleados, cobros, productos, servicios, etc.",
    technologies: ["Javascript", "Node.js", "Bootstrap", "Vite", "Vercel", "MySQL", "Turso", "Drizzle"],
    imageUrl: "/barberia.jpeg",
    demoType: "external",
    link: "https://peluqueria-invasion.vercel.app/",
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/mateoandres02", icon: Github, color: "hover:text-white" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/mateo-andres-013550222/", icon: Linkedin, color: "hover:text-blue-500" },
  { name: "WhatsApp", url: "https://wa.me/5493517594888/", icon: SiWhatsapp, color: "hover:text-green-500" }
];