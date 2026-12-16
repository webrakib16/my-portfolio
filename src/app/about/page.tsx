import type { Metadata } from "next";
import { Navbar } from "@/components/layout";
import { AboutPageView } from "@/components/about";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `About | ${profile.name}`,
  description: profile.objective,
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <AboutPageView />
    </>
  );
}

