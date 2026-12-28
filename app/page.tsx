import Hero from "../components/Hero";
import Projects from "../components/Projects";
import {
  About,
  Contact,
  Education,
  Experience,
  Skills,
} from "../components/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </main>
  );
}
