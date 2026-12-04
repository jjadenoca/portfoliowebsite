import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

// Same fonts as the old jadenoca.com: Bricolage Grotesque for headings, Plus Jakarta Sans for text.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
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
    <html lang="en" className={`${bricolage.variable} ${plusJakarta.variable} antialiased`}>
      <body className="font-sans">
        {/* Without JavaScript, show everything instead of waiting for scroll animations */}
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}.step-line span{transform:scaleX(1)}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
