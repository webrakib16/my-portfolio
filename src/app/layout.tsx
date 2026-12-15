import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/portfolio";
import ResumeFab from "@/components/ResumeFab";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import CommandPalette from "@/components/CommandPalette";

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
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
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
