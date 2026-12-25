import ProjectHeader from "../ProjectHeader";
import ScrollWindow from "./ScrollWindow";
import styles from "./Nexus.module.css";

export default function Nexus() {
  return (
    <section className={`inner ${styles.nexus}`}>
      <ProjectHeader
        name="Nexus"
        inside="el formulario se comprueba en el servidor y llega directo al correo de administración."
        stack="Next.js, React, Motion, Resend"
        url="https://nexusee.com"
      >
        La web de una ingeniería de Madrid: qué hace y quién está detrás. Tú bajas por aquí y ella baja contigo.
      </ProjectHeader>
      <ScrollWindow />
    </section>
  );
}
