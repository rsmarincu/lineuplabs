import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LineupLabs | Booking Intelligence for Electronic Music",
  description:
    "Data intelligence for electronic music promoters: city-level momentum, genre demand trends, and booking signal before budget decisions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
