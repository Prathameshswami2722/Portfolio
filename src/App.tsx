import { Navbar } from './components/Navbar';
import { HeroDitheringCard } from './components/ui/hero-dithering-card';
import { InteractiveSandboxes } from './components/InteractiveSandboxes';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-white">
      
      {/* Dynamic ambient radial gradients */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/10 blur-[140px] pointer-events-none rounded-full -z-10" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-accent-cyan/5 blur-[160px] pointer-events-none rounded-full -z-10" />

      {/* Floating Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="pt-20 md:pt-24 space-y-12 md:space-y-16">
        
        {/* Landing Hero (Theme from asset.md) */}
        <HeroDitheringCard />

        {/* Live Architecture Playground & Sandboxes */}
        <InteractiveSandboxes />

        {/* Featured Projects Showcase */}
        <ProjectsSection />

        {/* Technical Skills & Competencies */}
        <SkillsSection />

        {/* Experience & Education */}
        <ExperienceSection />

        {/* Contact & Inquiry */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
