import { useEffect, useRef, type RefObject } from "react";

/**
 * Ejecuta `effect` una vez por frame mientras se hace scroll y solo si `ref` está cerca
 * de la pantalla. No hace nada si la persona pidió menos movimiento.
 */
export function useScrollEffect(ref: RefObject<HTMLElement | null>, effect: (el: HTMLElement) => void) {
  const latest = useRef(effect);

  useEffect(() => {
    latest.current = effect;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const run = () => {
      frame = 0;
      latest.current(el);
    };
    const request = () => {
      frame ||= requestAnimationFrame(run);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        removeEventListener("scroll", request);
        if (entry.isIntersecting) {
          addEventListener("scroll", request, { passive: true });
          request();
        }
      },
      { rootMargin: "20% 0px" },
    );
    observer.observe(el);
    addEventListener("resize", request);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
    };
  }, [ref]);
}

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
