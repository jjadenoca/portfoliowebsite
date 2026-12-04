import { getTestimonialImages } from "@/lib/files";

// Optional: screenshots of client texts from /public/testimonials, shown under the videos.
// Shows nothing while the folder is empty. No fake texts, ever.
export default function ClientTexts() {
  const images = getTestimonialImages();
  if (images.length === 0) return null;

  return (
    <div className="mt-4 columns-2 gap-3 sm:gap-4">
      {images.map((src) => (
        <div key={src} className="mb-3 break-inside-avoid sm:mb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt="Screenshot of a text from a client"
            loading="lazy"
            className="w-full rounded-2xl border border-line"
          />
        </div>
      ))}
    </div>
  );
}
