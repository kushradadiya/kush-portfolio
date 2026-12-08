import React, { useState } from 'react';
import { Navbar, AccentTheme } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';

const THEME_HEX: Record<AccentTheme, string> = {
  cyan: '#22d3ee',
  violet: '#a855f7',
  emerald: '#10b981',
};

export function App() {
  const [accentTheme, setAccentTheme] = useState<AccentTheme>('cyan');
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#06080f] bg-grid-pattern text-slate-100 relative selection:bg-cyan-400/30">
      <Navbar
        accentTheme={accentTheme}
        onChangeTheme={setAccentTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection
          accentHex={THEME_HEX[accentTheme]}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer onOpenResume={() => setResumeOpen(true)} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
