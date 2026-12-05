import { useCallback, useEffect, useState } from "react";
import "./App.css";
import { ScrollTrigger } from "@/lib/gsap";
import { scrollToId } from "@/lib/scroll";
import { ThemeProvider } from "@/hooks/useTheme";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function App() {
  const [ready, setReady] = useState(false);
  const handleDone = useCallback(() => setReady(true), []);

  // Failsafe: never leave the site inert if the intro somehow fails to finish.
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 7000);
    return () => window.clearTimeout(id);
  }, []);

  // Once the intro is done, and after fonts/images settle, re-measure all triggers.
  useEffect(() => {
    if (!ready) return;
    ScrollTrigger.refresh();
    const hash = window.location.hash.slice(1);
    if (hash) scrollToId(hash, true);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => window.removeEventListener("load", refresh);
  }, [ready]);

  return (
    <ThemeProvider>
      <Preloader onDone={handleDone} />
      <div inert={!ready}>
        <Navbar ready={ready} />
        <main>
          <Hero ready={ready} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
      <ScrollProgress />
      <Cursor />
    </ThemeProvider>
  );
}
