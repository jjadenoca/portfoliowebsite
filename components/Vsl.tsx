import { getVsl } from "@/lib/files";

// Plays /public/vsl.mp4 (or .webm/.mov, optional cover /public/vsl-poster.jpg).
// Until that file exists the whole block is left out, so the live page shows no empty box.
export default function Vsl() {
  const { src, poster } = getVsl();
  if (!src) return null;

  return (
    <div className="mt-10">
      <video
        src={src}
        poster={poster ?? undefined}
        controls
        playsInline
        preload="metadata"
        className="w-full rounded-[20px] border border-line bg-black"
      />
    </div>
  );
}
