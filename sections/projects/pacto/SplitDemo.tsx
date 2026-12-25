"use client";

import { useState } from "react";
import styles from "./Pacto.module.css";

const DINNER = 60;

function Phone({ who, share }: { who: string; share: number }) {
  return (
    <div className={styles.phone}>
      <p className={styles.who}>{who}</p>
      <p className={styles.amount}>{(DINNER * share) / 100} €</p>
      <div className={styles.bar} aria-hidden="true">
        <div style={{ transform: `scaleX(${share / 100})` }} />
      </div>
    </div>
  );
}

/** El reparto proporcional de Pacto: cada uno paga según lo que aporta a la casa. */
export default function SplitDemo() {
  const [share, setShare] = useState(60);

  return (
    <>
      <div className={`above ${styles.phones}`} data-line="demo">
        <Phone who="Tú" share={share} />
        <div className={styles.lock}>
          <svg viewBox="0 0 24 24" role="img" aria-label="Mensaje cifrado">
            <path
              d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <Phone who="Tu pareja" share={100 - share} />
      </div>
      <div className={`above ${styles.control}`}>
        <label htmlFor="reparto">
          Una cena de {DINNER} €. De cada 100 € que entran en casa, tú ganas {share}.
        </label>
        <input
          id="reparto"
          type="range"
          min={10}
          max={90}
          step={5}
          value={share}
          onChange={(event) => setShare(Number(event.target.value))}
        />
        <p className={styles.note}>
          Muévelo: es la regla de reparto proporcional de la app. El diseño final aún está en marcha.
        </p>
      </div>
    </>
  );
}
