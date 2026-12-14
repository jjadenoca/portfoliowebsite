import { site } from "@/content/site";
import T from "./T";

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm sm:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-ink">{site.name}</p>
          <p className="mt-1 text-xs text-muted">
            © {new Date().getFullYear()} {site.legalName}
          </p>
        </div>
        <p className="text-muted">
          Instagram:{" "}
          {site.instagramHandle ? (
            <a
              href={`https://www.instagram.com/${site.instagramHandle}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              @{site.instagramHandle}
            </a>
          ) : (
            <T>[TODO: confirm handle]</T>
          )}
        </p>
      </div>
    </footer>
  );
}
