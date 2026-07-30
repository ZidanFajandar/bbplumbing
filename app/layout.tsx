import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BB Plumbing & Handy Man | 24 Hour Plumbing & Handyman Services",
  description:
    "Professional plumbing and handyman services available 24 hours a day. Geysers, burst pipes, roofing, electrical, tiling, painting, waterproofing and more.",
  metadataBase: new URL("https://bbplumbing.co.za"),
  openGraph: {
    title: "BB Plumbing & Handy Man | 24 Hour Plumbing & Handyman Services",
    description:
      "Professional plumbing and handyman services available 24 hours a day. Geysers, burst pipes, roofing, electrical, tiling, painting, waterproofing and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
