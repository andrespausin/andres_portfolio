import { site } from "@/content/site";
import line from "@/sections/line/Line.module.css";
import Figure from "./Figure";
import styles from "./Hero.module.css";

const title = ["Webs y apps,", "de la pantalla", "al servidor."];

export default function Hero() {
  return (
    <div className={styles.field} data-line="hero">
      <svg className={line.line} aria-hidden="true">
        <path data-line-copy pathLength={1} fill="none" stroke="var(--mint)" />
        <circle data-line-head fill="var(--paper)" stroke="var(--mint)" />
      </svg>
      <header className={styles.header}>
        <a href="#inicio" className={styles.name}>
          {site.name}
        </a>
        <nav aria-label="Principal" className={styles.nav}>
          <a href="#proyectos">Proyectos</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#contacto" className={styles.wide}>
            Contacto
          </a>
        </nav>
      </header>
      <section id="inicio" className={styles.hero}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            {title.map((words) => (
              <span key={words} className={styles.row}>
                <span>{words} </span>
              </span>
            ))}
          </h1>
          <p className={styles.lead}>
            Soy César, analista programador fullstack especializado en frontend. Trabajo en Mutuactivos y, por mi
            cuenta, hago webs y productos digitales para empresas y artistas.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href={`mailto:${site.email}`}>
              Cuéntame tu proyecto
            </a>
            <a className={styles.secondary} href="#proyectos">
              Ver proyectos
            </a>
          </div>
        </div>
        <Figure />
      </section>
    </div>
  );
}
