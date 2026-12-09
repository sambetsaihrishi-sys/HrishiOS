import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import TechEcosystem from "@/components/sections/TechEcosystem";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import GitHubDashboard from "@/components/sections/GitHubDashboard";
import TerminalSection from "@/components/sections/TerminalSection";
import Playground from "@/components/sections/Playground";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="w-full min-w-0">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <TechEcosystem />
      <Projects />
      <Certifications />
      <GitHubDashboard />
      <TerminalSection />
      <Playground />
      <Contact />
    </main>
  );
}