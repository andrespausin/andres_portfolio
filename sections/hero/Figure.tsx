"use client";

import Image from "next/image";
import { useRef } from "react";
import cesar from "@/assets/cesar.webp";
import { clamp, useScrollEffect } from "@/shared/hooks/useScrollEffect";
import styles from "./Hero.module.css";

export default function Figure() {
  const ref = useRef<HTMLDivElement>(null);

  // El retrato baja un poco más despacio que el fondo: da profundidad sin separarlo del borde.
  useScrollEffect(ref, (el) => {
    (el.firstElementChild as HTMLElement).style.transform = `translate3d(0, ${clamp(scrollY * 0.09, 0, 70)}px, 0)`;
  });

  return (
    <div ref={ref} className={styles.figure} data-line="figure">
      <div>
        <Image
          src={cesar}
          alt="César Pausin, con gafas redondas y camisa blanca, sonriendo de brazos cruzados"
          sizes="(max-width: 860px) 106vw, 46vw"
          priority
          className={styles.portrait}
        />
      </div>
    </div>
  );
}
