import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Co-Work Connect - Discover & Book Co-Working Spaces",
  description: "Discover, book, and network in nearby co-working and shared spaces on Abstract L2",
  keywords: ["co-working", "workspace", "networking", "blockchain", "Abstract"],
  openGraph: {
    title: "Co-Work Connect",
    description: "Discover, book, and network in nearby co-working and shared spaces",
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
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
