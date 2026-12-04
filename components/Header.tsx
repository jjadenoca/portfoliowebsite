import { site } from "@/content/site";
import ApplyButton from "./ApplyButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-5 sm:px-8">
        <a href="/" className="font-display text-xl font-semibold text-ink">
          {site.name}
        </a>
        <ApplyButton className="!px-5 !py-2 text-sm" />
      </div>
    </header>
  );
}
