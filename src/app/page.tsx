import { Navbar, SectionSidebar } from "@/components/layout";
import { Banner } from "@/components/hero";
import { Projects } from "@/components/projects";
import { TechStack } from "@/components/skills";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <SectionSidebar />
      <main className="flex-1">
        <Banner />
        <Projects />
        <TechStack />
        <Education />
        <Contact />
      </main>
    </>
  );
}
