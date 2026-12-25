"use client";

import Image from "next/image";
import { useRef } from "react";
import home from "@/assets/capturas/chazin-home.webp";
import music from "@/assets/capturas/chazin-music.webp";
import shows from "@/assets/capturas/chazin-shows.webp";
import { clamp, useScrollEffect } from "@/shared/hooks/useScrollEffect";
import styles from "./Chazin.module.css";

// `start`: por dónde empieza cada captura (0-1). `speed`: cuánto avanza al cruzar la pantalla.
const columns = [
  { image: music, start: 0, speed: 0.62, alt: "Página de lanzamientos con las portadas de los discos" },
  { image: home, start: 0.42, speed: -0.4, alt: "Portada de la web en el móvil, con el retrato del artista" },
  { image: shows, start: 0.1, speed: 0.85, alt: "Página de clubes y festivales en los que ha pinchado" },
];

export default function Wall() {
  const ref = useRef<HTMLDivElement>(null);

  useScrollEffect(ref, (wall) => {
    const box = wall.getBoundingClientRect();
    const progress = clamp((innerHeight - box.top) / (innerHeight + box.height));
    columns.forEach(({ start, speed }, i) => {
      const column = wall.children[i] as HTMLElement;
      const travel = Math.max(0, column.offsetHeight - box.height);
      column.style.transform = `translate3d(0, ${-clamp(start + progress * speed) * travel}px, 0)`;
    });
  });

  return (
    <div ref={ref} className={`above ${styles.wall}`}>
      {columns.map(({ image, alt }) => (
        <Image key={alt} src={image} alt={alt} sizes="(max-width: 860px) 45vw, 18vw" className={styles.shot} />
      ))}
    </div>
  );
}
