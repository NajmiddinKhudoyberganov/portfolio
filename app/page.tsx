import Hero from "../components/Hero";
import Tabs from "../components/Tabs";
import Projects from "../components/Projects";
import {
  About,
  Contact,
  Education,
  Skills,
} from "../components/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <Tabs>
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </Tabs>
    </main>
  );
}
