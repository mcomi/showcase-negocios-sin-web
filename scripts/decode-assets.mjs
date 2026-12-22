// Decodifica las fotos guardadas como base64 en public/assets-b64/<slug>/*.b64
// a archivos de imagen en public/assets/<slug>/.
// Se ejecuta como "prebuild" antes de `next build`, también en Vercel.
// La extensión de salida se detecta por el contenido (JPEG, WebP o PNG),
// porque alguna foto viene etiquetada como JPEG pero es WebP.
// Los archivos generados en public/assets/ no se suben al repo (.gitignore).
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "public", "assets-b64");
const DST = path.join(root, "public", "assets");

function extOf(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  )
    return "webp";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47)
    return "png";
  throw new Error("formato de imagen no reconocido");
}

let count = 0;
for (const slug of await readdir(SRC)) {
  const dir = path.join(SRC, slug);
  for (const file of await readdir(dir)) {
    if (!file.endsWith(".b64")) continue;
    const text = (await readFile(path.join(dir, file), "utf8")).trim();
    const buf = Buffer.from(text, "base64");
    const name = file.replace(/\.b64$/, "") + "." + extOf(buf);
    await mkdir(path.join(DST, slug), { recursive: true });
    await writeFile(path.join(DST, slug, name), buf);
    count += 1;
  }
}
console.log(`decode-assets: ${count} imágenes en public/assets`);

// Fuentes auto-hospedadas: se guardan como base64 en src/app/fonts/*.woff2.b64
// (el repo solo sube texto) y se decodifican aquí, antes de `next build`,
// para que next/font/local no dependa de red a Google Fonts en el build.
const FONT_DIR = path.join(root, "src", "app", "fonts");
let fonts = 0;
for (const file of await readdir(FONT_DIR)) {
  if (!file.endsWith(".woff2.b64")) continue;
  const text = (await readFile(path.join(FONT_DIR, file), "utf8")).trim();
  await writeFile(
    path.join(FONT_DIR, file.replace(/\.b64$/, "")),
    Buffer.from(text, "base64"),
  );
  fonts += 1;
}
console.log(`decode-assets: ${fonts} fuentes en src/app/fonts`);
