import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Features | Women's IP Alliance (WIPA)",
  description:
    "Explore the global features powering Women's IP Alliance — including 10-language messaging, 14 platform pillars, and the WIPA Resource Library.",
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
