import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "6CAT.AGENCY",
  description: "Independent digital studio in Vienna."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
