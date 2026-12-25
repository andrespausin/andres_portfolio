"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import english from "@/assets/capturas/cm-en.webp";
import spanish from "@/assets/capturas/cm-es.webp";
import styles from "./CmLlc.module.css";

const smooth = (t: number) => t * t * (3 - 2 * t);

export default function LanguageSlider() {
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [split, setSplit] = useState(50);

  // La primera vez que se ve, el divisor va y vuelve solo para enseñar que se puede mover.
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          if (touched.current) return;
          const t = Math.min(1, (now - start) / 2600);
          setSplit(t < 0.6 ? 94 - 84 * smooth(t / 0.6) : 10 + 40 * smooth((t - 0.6) / 0.4));
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={`above ${styles.slider}`} style={{ "--split": `${split}%` } as CSSProperties}>
      <Image src={english} alt="Portada de CM LLC en inglés" sizes="(max-width: 1240px) 90vw, 1240px" />
      <Image
        src={spanish}
        alt="La misma portada en español"
        sizes="(max-width: 1240px) 90vw, 1240px"
        className={styles.over}
      />
      <div className={styles.divider} aria-hidden="true">
        <span className={styles.left}>Español</span>
        <span className={styles.right}>English</span>
        <span className={styles.handle}>
          <svg width="28" height="28" viewBox="0 0 28 28">
            <path
              d="M10 7L3 14L10 21M18 7L25 14L18 21"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
      <input
        className={styles.range}
        type="range"
        min={6}
        max={94}
        step="any"
        value={split}
        onChange={(event) => {
          touched.current = true;
          setSplit(Number(event.target.value));
        }}
        aria-label="Cuánto se ve en español y cuánto en inglés"
        aria-valuetext={`${Math.round(split)} % en español`}
      />
    </div>
  );
}
