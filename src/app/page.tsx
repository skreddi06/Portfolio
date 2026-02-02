import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionReveal from "@/components/Effects/SectionReveal";

// Lazy load heavy visual effects
const ParticlesBackground = dynamic(() => import("@/components/Effects/ParticlesBackground"), { 
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#0a0f1c]" />
});
const MouseSpotlight = dynamic(() => import("@/components/Effects/MouseSpotlight"), { ssr: false });

// Lazy load heavy interactive components
const CodeEditorSkills = dynamic(() => import("@/components/CodeEditorSkills"));
const ExperienceTimeline = dynamic(() => import("@/components/ExperienceTimeline"));
const ProjectStack = dynamic(() => import("@/components/ProjectStack"));
const Contact = dynamic(() => import("@/components/Contact"));
const ChatWidget = dynamic(() => import("@/components/ChatWidget"), { ssr: false });

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-primary/30 bg-[#0a0f1c]">
      <ParticlesBackground />
      <MouseSpotlight />
      <Navbar />
      
      <Hero />
      
      <SectionReveal>
        <CodeEditorSkills />
      </SectionReveal>
      
      <SectionReveal>
        <ExperienceTimeline />
      </SectionReveal>
      
      <SectionReveal>
        <ProjectStack />
      </SectionReveal>
      
      <SectionReveal>
        <Contact />
      </SectionReveal>
      
      <ChatWidget />
    </main>
  );
}
