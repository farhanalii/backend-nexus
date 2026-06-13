import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import Craft from "@/sections/Craft";
import TechGalaxy from "@/sections/TechGalaxy";
import Metrics from "@/sections/Metrics";
import Projects from "@/sections/Projects";
import Timeline from "@/sections/Timeline";
import Playground from "@/sections/Playground";
import TerminalSection from "@/sections/TerminalSection";
import Testimonials from "@/sections/Testimonials";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Craft />
        <Metrics />
        <TechGalaxy />
        <Projects />
        <Timeline />
        <Playground />
        <TerminalSection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
