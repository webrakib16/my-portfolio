import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AboutPageView from "@/components/AboutPageView";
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

