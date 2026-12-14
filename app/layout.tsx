import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evan Textiles",
  description: "Thoughtfully chosen textiles and timeless pieces, woven with care.",
  applicationName: "Evan Textiles",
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
