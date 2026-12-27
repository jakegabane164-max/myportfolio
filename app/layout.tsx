import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const head = Space_Grotesk({ subsets: ["latin"], variable: "--font-head" });
const description = `Portfolio of ${site.name}, an Information Technology student and aspiring software developer.`;

export const metadata: Metadata = {
  title: `${site.name} | IT Student & Developer`,
  description,
  openGraph: { title: site.name, description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${head.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
