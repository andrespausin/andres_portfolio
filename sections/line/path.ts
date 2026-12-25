export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Anchors {
  page: Box;
  hero: Box;
  figure: Box;
  stop: Box;
  demo: Box;
  about: Box;
  end: Box;
}

/** Une puntos con tramos rectos y esquinas redondeadas. */
function rounded(points: [number, number][], radius: number) {
  const [first, ...rest] = points;
  let d = `M${first.map(Math.round)}`;
  rest.forEach(([x, y], i) => {
    const next = rest[i + 1];
    if (!next) {
      d += `L${Math.round(x)},${Math.round(y)}`;
      return;
    }
    const [px, py] = points[i];
    const inLen = Math.hypot(x - px, y - py);
    const outLen = Math.hypot(next[0] - x, next[1] - y);
    const r = Math.min(radius, inLen / 2, outLen / 2);
    const ax = x - ((x - px) / inLen) * r;
    const ay = y - ((y - py) / inLen) * r;
    const bx = x + ((next[0] - x) / outLen) * r;
    const by = y + ((next[1] - y) / outLen) * r;
    d += `L${[ax, ay].map(Math.round)}Q${[x, y, bx, by].map(Math.round)}`;
  });
  return d;
}

/** Entra por la derecha, pasa tras el retrato, baja por los proyectos y muere en el contacto. */
export function buildPath({ page, hero, figure, stop, demo, about, end }: Anchors) {
  const small = page.w < 861;
  const left = stop.x + stop.w / 2;
  const neck = figure.y + ((figure.w * 1949) / 1300) * 0.39;
  const demoY = demo.y + demo.h / 2;
  const right = small ? page.w - 11 : (demo.x + demo.w + page.w) / 2;
  const cross = about.y + (small ? 40 : 72);

  const start: [number, number][] = [[page.w + 20, neck]];
  if (small) {
    start.push([left, neck]);
  } else {
    const beside = Math.max(page.w * 0.525, figure.x - 20);
    const under = hero.y + hero.h + 62;
    start.push([beside, neck], [beside, under], [left, under]);
  }

  return {
    width: small ? 11 : 18,
    d: rounded(
      [...start, [left, demoY], [right, demoY], [right, cross], [left, cross], [left, end.y + 4]],
      small ? 30 : 64,
    ),
  };
}
