import ParticlesBackground from "@/components/Effects/ParticlesBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import CaseStudies from "@/components/CaseStudies";
import Contact from "@/components/Contact";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-primary/30">
      <ParticlesBackground />
      <Navbar />
      <Hero />
      <BentoGrid />
      <CaseStudies />
      <Contact />
      <ChatWidget />
    </main>
  );
}
