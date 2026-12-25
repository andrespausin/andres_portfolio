import ProjectHeader from "../ProjectHeader";
import LanguageSlider from "./LanguageSlider";
import styles from "./CmLlc.module.css";

export default function CmLlc() {
  return (
    <section className={`inner ${styles.cm}`}>
      <ProjectHeader
        name="CM LLC"
        inside="detecta tu idioma al entrar. Si falta una sola traducción, la web no se publica."
        stack="Next.js, TypeScript, Tailwind, Resend"
      >
        Una consultora de Florida que atiende en inglés y en español. Arrastra para cambiar de idioma.
      </ProjectHeader>
      <LanguageSlider />
    </section>
  );
}
