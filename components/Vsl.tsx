import { getVsl } from "@/lib/files";

// Plays /public/vsl.mp4 (or .webm/.mov, optional cover /public/vsl-poster.jpg).
// Until that file exists the whole block is left out, so the live page shows no empty box.
export default function Vsl() {
  const { src, poster } = getVsl();
  if (!src) return null;

  return (
    <div className="mx-auto mt-6 max-w-[720px]">
      <video
        src={src}
        poster={poster ?? undefined}
        controls
        playsInline
        preload="metadata"
        className="w-full rounded-[22px] border border-line bg-black shadow-[0_30px_60px_-30px_rgba(20,30,70,0.5),0_0_50px_-20px_rgba(53,102,238,0.4)]"
      />
    </div>
  );
}
