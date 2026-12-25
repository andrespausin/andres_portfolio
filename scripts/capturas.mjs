/**
 * Renueva las capturas de assets/capturas con las webs publicadas.
 *
 *   npm run capturas
 *
 * Si una web no responde o devuelve algo raro, se conserva su captura anterior y el resto sigue.
 * Lo lanza cada semana .github/workflows/capturas.yml.
 */
import { existsSync } from "node:fs";
import { rename, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../assets/capturas");
const CHAZIN = process.env.CHAZIN_URL ?? "https://www.djchazin.com";
const NEXUS = process.env.NEXUS_URL ?? "https://nexusee.com";
// CM LLC aún no tiene el dominio enlazado. Cuando lo tenga, pon aquí su dirección.
const CM = process.env.CM_URL ?? null;

const desktop = { width: 1440, height: 900 };
const mobile = { width: 390, height: 844 };

const browser = await chromium.launch();

/** Abre una página, rechaza cookies y la recorre entera para que aparezca todo su contenido. */
async function visit(url, { viewport, still = true }) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: viewport.width < 500 ? 2 : 1,
    reducedMotion: still ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  const response = await page.goto(url, { waitUntil: "load", timeout: 60_000 });
  if (!response?.ok()) throw new Error(`${url} respondió ${response?.status()}`);
  await page.waitForTimeout(1500);

  const reject = page.getByRole("button", { name: /rechazar|decline|reject/i }).first();
  if (await reject.isVisible().catch(() => false)) await reject.click();

  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += viewport.height / 2) {
    await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(350);
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(900);
  return { page, close: () => context.close() };
}

async function shoot(url, options, fullPage = true) {
  const { page, close } = await visit(url, options);
  const png = await page.screenshot({ fullPage });
  await close();
  return png;
}

/** Quita los tramos negros vacíos que dejan las animaciones con scroll fijo. */
async function collapseGaps(png, { longest = 260, keep = 60 } = {}) {
  const { width, height } = await sharp(png).metadata();
  const { data, info } = await sharp(png)
    .greyscale()
    .resize({ width: 72, height, fit: "fill", kernel: "cubic" })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const slices = [];
  let from = 0;
  let gap = -1;
  for (let y = 0; y <= height; y++) {
    const row = y < height ? data.subarray(y * info.width * info.channels, (y + 1) * info.width * info.channels) : [255];
    if (Math.max(...row) < 14) {
      if (gap < 0) gap = y;
      continue;
    }
    if (gap >= 0 && y - gap > longest) {
      slices.push([from, gap + keep]);
      from = y - keep;
    }
    gap = -1;
  }
  slices.push([from, height]);

  return stack(
    await Promise.all(
      slices.map(([top, bottom]) => sharp(png).extract({ left: 0, top, width, height: bottom - top }).png().toBuffer()),
    ),
  );
}

async function stack(parts) {
  const sizes = await Promise.all(parts.map((part) => sharp(part).metadata()));
  let top = 0;
  const layers = parts.map((input, i) => {
    const layer = { input, left: 0, top };
    top += sizes[i].height;
    return layer;
  });
  return sharp({ create: { width: sizes[0].width, height: top, channels: 3, background: "#000" } })
    .composite(layers)
    .png()
    .toBuffer();
}

/** Diferencia media entre dos imágenes (0-255), para no publicar cambios invisibles. */
async function difference(a, b) {
  const [ma, mb] = await Promise.all([sharp(a).metadata(), sharp(b).metadata()]);
  if (ma.width !== mb.width || Math.abs(ma.height - mb.height) > 4) return Infinity;
  const pixels = (file) => sharp(file).removeAlpha().resize(200, 400, { fit: "fill" }).raw().toBuffer();
  const [pa, pb] = await Promise.all([pixels(a), pixels(b)]);
  return pa.reduce((sum, value, i) => sum + Math.abs(value - pb[i]), 0) / pa.length;
}

async function save(name, png, { width, maxHeight, quality = 80 }) {
  const file = path.join(OUT, `${name}.webp`);
  const temp = `${file}.tmp`;
  const resized = await sharp(png).resize({ width }).png().toBuffer();
  const { height } = await sharp(resized).metadata();
  if (height < 400) throw new Error(`${name}: la captura salió demasiado corta (${height} px)`);

  await sharp(resized)
    .extract({ left: 0, top: 0, width, height: Math.min(height, maxHeight ?? height) })
    .webp({ quality })
    .toFile(temp);

  if (existsSync(file) && (await difference(file, temp)) < 0.6) {
    await rm(temp);
    console.log(`= ${name}: sin cambios`);
    return;
  }
  await rename(temp, file);
  console.log(`✓ ${name}: actualizada`);
}

const jobs = [
  ...[
    ["chazin-home", "/"],
    ["chazin-music", "/music"],
    ["chazin-shows", "/shows"],
  ].map(([name, route]) => async () => {
    await save(name, await shoot(CHAZIN + route, { viewport: mobile }), { width: 600, maxHeight: 2900 });
  }),

  // Portada y servicios, y después la página Sobre nosotros sin el pie.
  async () => {
    const home = await visit(NEXUS, { viewport: desktop, still: false });
    const homeEnd = await home.page.evaluate(() => {
      const heading = [...document.querySelectorAll("h2")].find((h) => /seguridad/i.test(h.textContent));
      if (!heading) return null;
      // Sube hasta la franja completa que contiene ese titular.
      let band = heading;
      while (band.parentElement && band.parentElement.offsetHeight < 700) band = band.parentElement;
      return Math.round(band.getBoundingClientRect().bottom + scrollY);
    });
    const homeShot = await home.page.screenshot({
      fullPage: true,
      clip: { x: 0, y: 0, width: 1440, height: homeEnd ?? 2540 },
    });
    await home.close();

    const about = await visit(`${NEXUS}/about`, { viewport: desktop, still: false });
    const aboutEnd = await about.page.evaluate(() => {
      const footer = document.querySelector("footer");
      return Math.round(footer ? footer.getBoundingClientRect().top + scrollY : document.documentElement.scrollHeight);
    });
    const aboutShot = await about.page.screenshot({
      fullPage: true,
      clip: { x: 0, y: 0, width: 1440, height: aboutEnd },
    });
    await about.close();

    await save("nexus", await stack([await collapseGaps(homeShot), aboutShot]), { width: 1200 });
  },

  ...(CM
    ? ["es", "en"].map((lang) => async () => {
        await save(`cm-${lang}`, await shoot(`${CM}/${lang}`, { viewport: desktop }, false), { width: 1440, quality: 86 });
      })
    : []),
];

let failed = 0;
for (const job of jobs) {
  try {
    await job();
  } catch (error) {
    failed++;
    console.error(`✗ ${error.message}`);
  }
}

await browser.close();
if (failed === jobs.length) process.exitCode = 1;
