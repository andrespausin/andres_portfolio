import { site } from "@/content/site";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <footer id="contacto" className={styles.contact} data-line="end">
      <h2 className={styles.title}>¿Qué quieres poner en marcha?</h2>
      <div className={styles.links}>
        <a className={styles.mail} href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <a href={site.linkedin}>LinkedIn</a>
        <a href={site.github}>GitHub</a>
      </div>
    </footer>
  );
}
