import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zenith Infra | Architectural Real Estate & Urban Developments",
  description:
    "Explore Zenith Infra's signature residential towers, Grade-A commercial hubs, waterfront villas, and sustainable urban infrastructure.",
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
