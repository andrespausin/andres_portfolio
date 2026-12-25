"use client";

import Image from "next/image";
import { useRef } from "react";
import nexus from "@/assets/capturas/nexus.webp";
import { clamp, useScrollEffect } from "@/shared/hooks/useScrollEffect";
import styles from "./Nexus.module.css";

/** La ventana se queda fija mientras la captura avanza al ritmo del scroll de la página. */
export default function ScrollWindow() {
  const ref = useRef<HTMLDivElement>(null);

  useScrollEffect(ref, (track) => {
    const frame = track.firstElementChild as HTMLElement;
    const shot = frame.firstElementChild as HTMLElement;
    const top = parseFloat(getComputedStyle(frame).top) || 0;
    const progress = clamp((top - track.getBoundingClientRect().top) / (track.offsetHeight - frame.offsetHeight));
    shot.style.transform = `translate3d(0, ${-progress * (shot.offsetHeight - frame.offsetHeight)}px, 0)`;
  });

  return (
    <div ref={ref} className={`above ${styles.track}`}>
      <div className={styles.window}>
        <Image
          src={nexus}
          alt="Recorrido por la web de Nexus Engineering & Energy: la portada, sus tres servicios y la página Sobre nosotros con el equipo"
          sizes="(max-width: 860px) 86vw, 90vw"
          className={styles.shot}
        />
      </div>
      <div className={styles.runway} />
    </div>
  );
}
