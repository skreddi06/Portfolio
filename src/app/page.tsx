import ParticlesBackground from "@/components/Effects/ParticlesBackground";
import MouseSpotlight from "@/components/Effects/MouseSpotlight";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CodeEditorSkills from "@/components/CodeEditorSkills";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ProjectStack from "@/components/ProjectStack";
import Contact from "@/components/Contact";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-primary/30">
      <ParticlesBackground />
      <MouseSpotlight />
      <Navbar />
      <Hero />
      <CodeEditorSkills />
      <ExperienceTimeline />
      <ProjectStack />
      <Contact />
      <ChatWidget />
    </main>
  );
}






