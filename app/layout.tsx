import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const siteFont = localFont({
  src: [
    { path: "./fonts/regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/medium.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-site",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AEXIS",
  description: "Research and engineering for emergent design and technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${siteFont.variable} theme-aexis`}>
      <body className="antialiased p-8">{children}</body>
    </html>
  );
}
