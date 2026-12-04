import fs from "node:fs";
import path from "node:path";

// These run at build time (and on each request in dev), never in the browser.

const IMAGE = /\.(png|jpe?g|webp|avif|gif)$/i;
const VIDEO = /\.(mp4|webm|mov)$/i;

// Finds /public/<dir>/<name>.<ext> for a matching extension and returns its URL, or null.
function findPublicFile(dir: string, name: string, kind: RegExp): string | null {
  const abs = path.join(process.cwd(), "public", dir);
  if (!fs.existsSync(abs)) return null;
  const file = fs.readdirSync(abs).find((f) => kind.test(f) && path.parse(f).name === name);
  if (!file) return null;
  return "/" + [dir, file].filter(Boolean).join("/");
}

// Every image in /public/testimonials, sorted by filename.
export function getTestimonialImages(): string[] {
  const dir = path.join(process.cwd(), "public", "testimonials");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE.test(file))
    .sort()
    .map((file) => `/testimonials/${file}`);
}

// /public/vsl.mp4 (or .webm/.mov) and its optional cover /public/vsl-poster.jpg.
export function getVsl(): { src: string | null; poster: string | null } {
  return { src: findPublicFile("", "vsl", VIDEO), poster: findPublicFile("", "vsl-poster", IMAGE) };
}
