import Wall from "./Wall";
import styles from "./Chazin.module.css";

export default function Chazin() {
  return (
    <section className={styles.chazin}>
      <div className={`inner above ${styles.body}`}>
        <div className={styles.copy}>
          <span className={`stop ${styles.stop}`} data-line="stop" aria-hidden="true" />
          <h3 className={styles.name}>DJ Chazin</h3>
          <p className={styles.summary}>
            Música, clubes, prensa y contratación. Pensada primero para el móvil, que es donde se escucha.
          </p>
          <p className={styles.inside}>
            Por dentro: Spotify solo se carga al pulsar play y cada página sale ya construida, para que abra rápido.
          </p>
          <p className={styles.stack}>Next.js, GSAP, Lenis, d3-geo</p>
          <a className={styles.link} href="https://www.djchazin.com">
            djchazin.com
          </a>
        </div>
      </div>
      <Wall />
    </section>
  );
}
