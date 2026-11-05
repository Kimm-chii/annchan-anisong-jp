import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Music from "./components/Music";
import Community from "./components/Community";
import Footer from "./components/Footer";
import IntroSplash from "./components/IntroSplash";
import OpenGraphHead from "./components/OpenGraphHead";
import GrainOverlay from "./components/GrainOverlay";
import AmbientGlowBackground from "./components/AmbientGlowBackground";

export default function App() {
  // One page, so anchor links scroll with JS and the address bar stays clean
  useEffect(() => {
    const behavior = (): ScrollBehavior =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href^="#"]');
      if (!link) return;
      e.preventDefault();
      const id = link.getAttribute("href")!.slice(1);
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: behavior() });
      else window.scrollTo({ top: 0, behavior: behavior() });
    };

    // Old shared links like /#music still land on their section
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      requestAnimationFrame(() => target?.scrollIntoView());
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="min-h-[calc(var(--sh,1vh)*100)] text-gray-800 font-sans selection:bg-pink-200 selection:text-pink-900 relative">
      <GrainOverlay />
      <AmbientGlowBackground />
      <OpenGraphHead />
      <IntroSplash />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Music />
        <Community />
      </main>
      <Footer />
    </div>
  );
}
