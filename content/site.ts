export const site = {
  url: "https://andres-portfolio-three.vercel.app",
  name: "César Pausin",
  title: "César Pausin · Webs y apps, de la pantalla al servidor",
  description:
    "Analista programador fullstack especializado en frontend. Hago webs y productos digitales para empresas y artistas, de principio a fin.",
  email: "ing.andrespausin@gmail.com",
  linkedin: "https://www.linkedin.com/in/cesarpausin",
  github: "https://github.com/andrespausin",
};

export interface Job {
  period: string;
  role: string;
  company: string;
  summary: string;
}

export const jobs: Job[] = [
  {
    period: "Abr. 2026 – Actualidad",
    role: "Analista programador fullstack, especializado en frontend",
    company: "Mutuactivos",
    summary: "Desarrollo de principio a fin, con el foco en lo que la gente ve y usa.",
  },
  {
    period: "Ene. 2026 – Actualidad",
    role: "Webs y apps por mi cuenta",
    company: "Proyectos independientes",
    summary: "Las webs que acabas de recorrer, de la primera idea a la publicación.",
  },
  {
    period: "Ago. 2025 – Actualidad",
    role: "Fullstack, equipo fundador",
    company: "Startup en fase pre-seed",
    summary: "La primera versión del producto desde cero, con React Native, NestJS y PostgreSQL.",
  },
  {
    period: "Feb. 2024 – Sep. 2025",
    role: "Ingeniero de soporte técnico",
    company: "Grandstream Networks",
    summary: "Fallos críticos de redes y telefonía, y certificaciones oficiales por Latinoamérica.",
  },
  {
    period: "Ago. 2023 – Abr. 2024",
    role: "Desarrollador fullstack",
    company: "Bob Abreu Baseball Academy",
    summary: "Una plataforma interna que redujo un 30 % el trabajo manual de administración.",
  },
  {
    period: "Oct. 2023 – Dic. 2023",
    role: "Desarrollador fullstack",
    company: "Multiservicios Industriales Carabobo",
    summary: "Un ERP a medida para inventario y facturación, entregado en tres meses.",
  },
];
