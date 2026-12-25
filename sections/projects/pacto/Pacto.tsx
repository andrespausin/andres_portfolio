import ProjectHeader from "../ProjectHeader";
import SplitDemo from "./SplitDemo";
import styles from "./Pacto.module.css";

export default function Pacto() {
  return (
    <section className={`inner ${styles.pacto}`}>
      <ProjectHeader
        name="Pacto"
        status="En desarrollo"
        inside="el servidor solo reparte mensajes cifrados. Las cuentas se hacen en cada móvil."
        stack="React Native, NestJS, SQLite cifrado"
      >
        Una app para llevar las cuentas en pareja sin que nadie más vea las cifras. Ni siquiera yo.
      </ProjectHeader>
      <SplitDemo />
    </section>
  );
}
