import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://primestudio3m.github.io"),
  title: "PrimeStudio 3M — Mobile Apps & Games",
  description:
    "Explore Dailuno, Rowumi, DuoViko and Iron Rumble. Find our mobile games, app support and privacy policies.",
  keywords: [
    "PrimeStudio 3M",
    "mobile games",
    "Android games",
    "puzzle games",
    "kids games",
    "indie game studio",
  ],
  authors: [{ name: "PrimeStudio 3M" }],
  openGraph: {
    title: "PrimeStudio 3M — Mobile Apps & Games",
    description:
      "Tools for creators and independent professionals, offline battles and mobile puzzles.",
    url: "https://primestudio3m.github.io",
    siteName: "PrimeStudio 3M",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1747,
        height: 909,
        alt: "PrimeStudio 3M — Mobile Apps & Games",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PrimeStudio 3M — Mobile Apps & Games",
    description:
      "Tools for creators and independent professionals, offline battles and mobile puzzles.",
    images: ["/og.png"],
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
