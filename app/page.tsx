import Hero from "../components/Hero";
import Tabs from "../components/Tabs";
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
      <Tabs>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </Tabs>
    </main>
  );
}
