import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jastip Website",
  description: "Layanan Jasa Titip Terpercaya",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#fefce8]">{children}</body>
    </html>
  );
}
