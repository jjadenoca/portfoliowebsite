import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

// Look copied from originstory.cc (Jaden, 2026-12-14): Playfair Display headings with an italic accent word,
// Inter for text.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.metaTitle,
  description: site.metaDescription,
  // Link previews (Instagram bio link, DMs, Slack). The image is public/og.jpg, a square crop of his photo.
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.metaTitle,
    description: site.metaDescription,
    images: [{ url: "/og.jpg", width: 850, height: 850, alt: site.name }],
  },
  twitter: {
    card: "summary",
    title: site.metaTitle,
    description: site.metaDescription,
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} antialiased`}>
      <body className="font-sans">
        {/* Soft coral glows behind the page, like originstory.cc */}
        <div aria-hidden="true" className="orbs">
          <i className="orb o1" />
          <i className="orb o2" />
          <i className="orb o3" />
          <i className="orb o4" />
          <i className="orb o5" />
          <i className="orb o6" />
        </div>
        {children}
      </body>
    </html>
  );
}
