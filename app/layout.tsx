import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const viewport: Viewport = {
  themeColor: "#df7486",
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: `${site.name} | ${site.tagline}`,
  description:
    `${site.offer.name} for birthdays, weddings, and little celebrations. Order from ${site.name} in ${site.location}.`,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description:
      `${site.offer.name} for birthdays, weddings, and little celebrations. Made with love in ${site.shortLocation}.`,
    ...(siteUrl
      ? { images: [{ url: "/Cute Bear Birthday Cake Close-Up.png", alt: "A celebration cake from Junaira Bakes" }] }
      : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
