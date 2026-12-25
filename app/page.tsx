import Line from "@/sections/line/Line";
import Hero from "@/sections/hero/Hero";
import Projects from "@/sections/projects/Projects";
import About from "@/sections/about/About";
import Contact from "@/sections/contact/Contact";

export default function Home() {
  return (
    <div className="page" data-line="page">
      <a className="skip" href="#proyectos">
        Saltar a los proyectos
      </a>
      <Line />
      <Hero />
      <main>
        <Projects />
        <About />
      </main>
      <Contact />
    </div>
  );
}
