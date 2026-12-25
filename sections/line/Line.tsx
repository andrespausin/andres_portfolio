"use client";

import { useEffect } from "react";
import { buildPath, type Anchors, type Box } from "./path";
import styles from "./Line.module.css";

const SAMPLES = 500;
const names = ["page", "hero", "figure", "stop", "demo", "about", "end"] as const;

function measure(): Anchors {
  const origin = document.querySelector('[data-line="page"]')!.getBoundingClientRect();
  const boxes = names.map((name) => {
    const b = document.querySelector(`[data-line="${name}"]`)!.getBoundingClientRect();
    return [name, { x: b.left - origin.left, y: b.top - origin.top, w: b.width, h: b.height } satisfies Box];
  });
  return Object.fromEntries(boxes);
}

/**
 * Una sola línea para toda la página. Fuera del hero la pinta este SVG; dentro la repite
 * el <path data-line-copy> del hero en otro color, con el mismo trazado y el mismo avance.
 */
export default function Line() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('[data-line="page"]')!;
    const paths = [...document.querySelectorAll<SVGPathElement>("[data-line-copy]")];
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let reach: number[] = [];
    let progress = 0;
    let frame = 0;

    const paint = () => {
      frame = 0;
      let target = 1;
      if (!still.matches) {
        const y = scrollY + innerHeight * 0.8;
        const i = reach.findIndex((point) => point > y);
        target = i < 0 ? 1 : i / SAMPLES;
      }
      progress = still.matches ? 1 : progress + (target - progress) * 0.12;
      if (Math.abs(target - progress) < 0.0005) progress = target;
      for (const path of paths) path.style.strokeDashoffset = String(1 - progress);
      if (progress !== target) request();
    };
    const request = () => {
      frame ||= requestAnimationFrame(paint);
    };

    const trace = () => {
      const { d, width } = buildPath(measure());
      for (const path of paths) {
        path.setAttribute("d", d);
        path.setAttribute("stroke-width", String(width));
        path.style.strokeDasharray = "1 1";
      }
      // Hasta dónde ha bajado la línea en cada punto, para que siempre vaya con el scroll.
      const length = paths[0].getTotalLength();
      let lowest = 0;
      reach = Array.from({ length: SAMPLES + 1 }, (_, i) => {
        lowest = Math.max(lowest, paths[0].getPointAtLength((length * i) / SAMPLES).y);
        return lowest;
      });
      request();
    };

    const observer = new ResizeObserver(trace);
    observer.observe(page);
    addEventListener("scroll", request, { passive: true });
    still.addEventListener("change", request);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      still.removeEventListener("change", request);
    };
  }, []);

  return (
    <svg className={styles.line} aria-hidden="true">
      <path data-line-copy pathLength={1} fill="none" stroke="var(--green-line)" />
    </svg>
  );
}
