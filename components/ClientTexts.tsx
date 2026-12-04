import { getTestimonialImages } from "@/lib/files";
import Reveal from "./Reveal";

// Optional: screenshots of client texts from /public/testimonials, shown under the videos.
// Shows nothing while the folder is empty. No fake texts, ever.
export default function ClientTexts() {
  const images = getTestimonialImages();
  if (images.length === 0) return null;

  return (
    <div className="mt-4 columns-2 gap-3 sm:gap-4">
      {images.map((src, i) => (
        <Reveal key={src} delay={(i % 2) * 100} className="mb-3 break-inside-avoid sm:mb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt="Screenshot of a text from a client"
            loading="lazy"
            className="w-full rounded-[22px] border border-line"
          />
        </Reveal>
      ))}
    </div>
  );
}
