import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import SectionSidebar from "@/components/SectionSidebar";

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
