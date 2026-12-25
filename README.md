# Portfolio de César Pausin

https://andres-portfolio-three.vercel.app

Next.js (App Router, todo prerenderizado), React, TypeScript y CSS Modules. Sin librerías de animación.

```bash
npm install
npm run dev
```

## Dónde está cada cosa

| Ruta | Qué hay |
| --- | --- |
| `content/site.ts` | Datos de contacto y trayectoria |
| `app/globals.css` | Colores, tipografías y espaciado |
| `sections/line/` | La línea que recorre la página: `path.ts` calcula el trazado y `Line.tsx` lo dibuja con el scroll |
| `sections/projects/` | Una carpeta por proyecto |
| `assets/capturas/` | Capturas de las webs. Las genera un script, no se editan a mano |

La línea se engancha a los elementos con `data-line="…"`. Si mueves una sección, se recalcula sola.

## Capturas automáticas

`.github/workflows/capturas.yml` visita las webs cada lunes y, si algo cambió, actualiza las capturas en `main`,
lo que lanza un despliegue. Para hacerlo al momento: **Actions → Renovar capturas de proyectos → Run workflow**, o en local:

```bash
npx playwright install chromium
npm run capturas
```

Si una web no responde, se conserva su captura anterior.

**CM LLC** entra en la rotación cuando tenga dominio: ponlo en `CM` dentro de `scripts/capturas.mjs` y pásalo como `url`
en `sections/projects/cm-llc/CmLlc.tsx`.
