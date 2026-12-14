import { site } from "@/content/site";

// Centered wordmark over a hairline, like originstory.cc. No button up here.
export default function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-center px-5 sm:px-8">
        <a href="/" className="font-display text-xl font-semibold text-ink">
          {site.name}
        </a>
      </div>
    </header>
  );
}
