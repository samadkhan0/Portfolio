import About from "@/components/About";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";


import Contact from "@/components/Contact";
import TechStack3D from "@/components/TechStack3D";
import Journey from "@/components/Journey";
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      
      <TechStack3D />
      <Journey />
      
      <Projects />
      <Contact />

    
    
    </main>
  );
}
