import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Trust from "@/components/Trust";
import Process from "@/components/Process";
import About from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <Trust />
      <Process />
      <About />
      <Contact />
    </>
  );
}
