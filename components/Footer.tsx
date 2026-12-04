import { site } from "@/content/site";
import ApplyButton from "./ApplyButton";
import T from "./T";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-5 py-14 text-center sm:px-8">
        <p className="font-display text-2xl font-semibold text-ink">{site.name}</p>
        <ApplyButton />
        <p className="text-sm text-muted">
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
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {site.legalName}
        </p>
      </div>
    </footer>
  );
}
