import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/portfolio";
import { CommandPalette, Footer, ResumeFab, ScrollProgress } from "@/components/layout";
import { AmbientBackdrop } from "@/components/shared";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.objective,
  keywords: [
    profile.name,
    profile.role,
    "Portfolio",
    "Next.js",
    "React",
    "Node.js",
  ],
  authors: [{ name: profile.name }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${playfair.variable} dark h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col overflow-x-hidden">
        <ScrollProgress />
        <AmbientBackdrop />
        <CommandPalette />
        {children}
        <Footer />
        <ResumeFab />
      </body>
    </html>
  );
}
