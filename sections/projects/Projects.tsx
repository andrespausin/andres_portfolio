import Chazin from "./chazin/Chazin";
import CmLlc from "./cm-llc/CmLlc";
import Nexus from "./nexus/Nexus";
import Pacto from "./pacto/Pacto";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <>
      <section id="proyectos" className={`inner ${styles.intro}`}>
        <h2 className={`above ${styles.title}`}>Estos proyectos se recorren.</h2>
      </section>
      <Chazin />
      <CmLlc />
      <Nexus />
      <Pacto />
    </>
  );
}
