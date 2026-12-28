import About from "@/components/About";
import Contact from "@/components/Contact";
import Projects from "@/components/Projects";
import Session from "@/components/Session";
import ShortVersion from "@/components/ShortVersion";
import Skills from "@/components/Skills";
import Welcome from "@/components/Welcome";
import Work from "@/components/Work";

export default function Home() {
  return (
    <Session short={<ShortVersion />}>
      <Welcome />
      <About />
      <Work />
      <Projects />
      <Skills />
      <Contact />
    </Session>
  );
}
