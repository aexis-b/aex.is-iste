import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const siteFont = localFont({
  src: "../public/font.woff",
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
    <html lang="en">
      <body className={`${siteFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
