import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { env } from "./env";

export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;
const MAX_SIDE = 2000;
const FILE_PATTERN = /^[a-z0-9-]+\.(jpg|webp)$/;
const TYPES = { jpg: "image/jpeg", webp: "image/webp" } as const;

/** Reduz, corrige a rotação e remove metadados (como a localização da foto). */
export async function saveImage(input: Buffer): Promise<string> {
  const image = sharp(input, { limitInputPixels: 80_000_000 }).rotate();
  const { isOpaque } = await sharp(input, { limitInputPixels: 80_000_000 }).stats();
  const resized = image.resize({
    width: MAX_SIDE,
    height: MAX_SIDE,
    fit: "inside",
    withoutEnlargement: true,
  });

  const output = isOpaque
    ? await resized.jpeg({ quality: 82, mozjpeg: true }).toBuffer()
    : await resized.webp({ quality: 85 }).toBuffer();

  const name = `${randomUUID()}.${isOpaque ? "jpg" : "webp"}`;
  await mkdir(env.uploadDir, { recursive: true });
  await writeFile(path.join(env.uploadDir, name), output);
  return `/media/${name}`;
}

export async function readImage(name: string) {
  const match = FILE_PATTERN.exec(name);
  if (!match) return null;
  try {
    const data = await readFile(path.join(env.uploadDir, name));
    return { data, type: TYPES[match[1] as keyof typeof TYPES] };
  } catch {
    return null;
  }
}
