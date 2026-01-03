import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import SocialSidebar from "@/components/SocialSidebar";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="bg-[#0a0a0a] min-h-screen">
        <Navigation />
        <SocialSidebar />
        <ScrollToTop />
        <Hero />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
    </SmoothScrollProvider>
  );
}
