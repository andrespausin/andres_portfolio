"use client";

import { useEffect } from "react";
import { buildPath, type Anchors, type Box } from "./path";
import styles from "./Line.module.css";

const SAMPLES = 500;
// La petición sale cuando el retrato ya casi está en su sitio (ver Hero.module.css).
const INTRO_START = 550;
const INTRO_DURATION = 950;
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
    const heads = [...document.querySelectorAll<SVGCircleElement>("[data-line-head]")];
    let reach: number[] = [];
    let length = 0;
    let progress = 0;
    let frame = 0;
    // Solo hay entrada si se empieza por arriba: con #sobre-mi o al volver atrás, la línea alcanza al scroll.
    let intro = !still.matches && scrollY < 80;
    let introFrom = 0;

    const paint = (now: number) => {
      frame = 0;
      if (!reach.length) return; // aún sin trazar: lo pide trace()

      let target = 1;
      if (!still.matches) {
        const y = scrollY + innerHeight * 0.8;
        const i = reach.findIndex((point) => point > y);
        target = i < 0 ? 1 : i / SAMPLES;
      }
      if (still.matches) {
        progress = 1;
      } else if (intro) {
        const t = Math.min(1, Math.max(0, (now - introFrom) / INTRO_DURATION));
        progress = target * (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2);
        intro = t < 1;
      } else {
        progress += (target - progress) * 0.12;
        if (Math.abs(target - progress) < 0.0005) progress = target;
      }
      for (const path of paths) path.style.strokeDashoffset = String(1 - progress);
      const tip = paths[0].getPointAtLength(length * progress);
      for (const head of heads) head.setAttribute("transform", `translate(${tip.x} ${tip.y})`);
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
      for (const head of heads) {
        head.setAttribute("r", String(width * 0.8));
        head.setAttribute("stroke-width", String(width * 0.4));
      }
      // Hasta dónde ha bajado la línea en cada punto, para que siempre vaya con el scroll.
      length = paths[0].getTotalLength();
      let lowest = 0;
      reach = Array.from({ length: SAMPLES + 1 }, (_, i) => {
        lowest = Math.max(lowest, paths[0].getPointAtLength((length * i) / SAMPLES).y);
        return lowest;
      });
      request();
    };

    introFrom = Math.max(performance.now(), INTRO_START);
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
      <circle data-line-head fill="var(--paper)" stroke="var(--green-line)" />
    </svg>
  );
}
