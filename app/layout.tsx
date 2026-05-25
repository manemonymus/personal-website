import type { Metadata } from "next";
import { Archivo, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Providers from "@/components/providers/Providers";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anuj Nair — CS Student & Developer",
  description:
    "Personal portfolio of Anuj Nair, CS sophomore at Purdue University. Building interactive web experiences.",
  keywords: ["developer", "portfolio", "Purdue", "full-stack", "React", "Next.js"],
  authors: [{ name: "Anuj Nair", url: "https://github.com/manemonymus" }],
  openGraph: {
    title: "Anuj Nair — Developer",
    description: "CS sophomore at Purdue. Building cool things for the web.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuj Nair — Developer",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body style={{ fontFamily: "var(--font-space), sans-serif" }}>
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
