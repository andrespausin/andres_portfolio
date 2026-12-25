import { jobs } from "@/content/site";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="sobre-mi" className={`inner ${styles.about}`} data-line="about">
      <div className={`above ${styles.intro}`}>
        <div>
          <h2 className={styles.title}>Sobre mí</h2>
          <p className={styles.claim}>Aprendí a explicar la tecnología arreglando redes.</p>
        </div>
        <div className={styles.story}>
          <p>
            Soy César Andrés Pausin, ingeniero en computación por la Universidad José Antonio Páez, en Venezuela. En
            Grandstream resolvía fallos críticos de redes y formaba a ingenieros por Latinoamérica. Ahí aprendí a
            llegar al fondo de un problema y a contarlo sin jerga.
          </p>
          <p>
            Hoy vivo en Madrid y construyo lo que se ve y lo que hay detrás. Trato contigo directamente, desde la
            primera conversación hasta que tu web está publicada.
          </p>
        </div>
      </div>

      <h3 className={`above ${styles.subtitle}`}>Dónde he trabajado</h3>
      <ol className={`above ${styles.jobs}`}>
        {jobs.map((job) => (
          <li key={job.company} className={styles.job}>
            <span className={`stop ${styles.stop}`} aria-hidden="true" />
            <p className={styles.period}>{job.period}</p>
            <div>
              <h4 className={styles.company}>{job.company}</h4>
              <p className={styles.role}>{job.role}</p>
            </div>
            <p className={styles.summary}>{job.summary}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
