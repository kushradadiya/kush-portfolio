import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  FileText,
  ArrowDownRight,
  Box,
  Dna,
  Atom,
  Move3d,
} from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';
import { HeroScene, HeroModelType } from './three/HeroScene';
import { MagneticButton } from './ui/MagneticButton';

interface HeroSectionProps {
  accentHex: string;
  onOpenResume: () => void;
}

const MODEL_OPTIONS: { id: HeroModelType; label: string; icon: React.ReactNode }[] = [
  { id: 'quantum', label: 'Quantum Core', icon: <Atom className="w-3.5 h-3.5" /> },
  { id: 'helix', label: 'Neural Helix', icon: <Dna className="w-3.5 h-3.5" /> },
  { id: 'tesseract', label: 'Cyber Cube', icon: <Box className="w-3.5 h-3.5" /> },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ accentHex, onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeModel, setActiveModel] = useState<HeroModelType>('quantum');

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % DEVELOPER_PROFILE.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 sm:pt-28 lg:pt-24 flex items-center overflow-hidden"
    >
      {/* Ambient Radial Glows */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[140px] opacity-25 transition-colors duration-700"
        style={{ background: accentHex }}
      />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-violet-600/20 blur-[150px]" />

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            {/* Profile Avatar + Availability Pill */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="relative group shrink-0">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan-400 via-sky-400 to-violet-500 opacity-75 blur-sm group-hover:opacity-100 group-hover:blur transition-all duration-300" />
                <img
                  src={DEVELOPER_PROFILE.avatar}
                  alt={DEVELOPER_PROFILE.name}
                  loading="eager"
                  className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-white/25 photo-clarity group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  title="Available for Opportunities"
                  className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#06080f] shadow-md"
                />
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-emerald-400/30 text-xs font-mono text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>{DEVELOPER_PROFILE.availability}</span>
              </div>
            </div>

            {/* Heading */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold font-display tracking-tight leading-[1.08]">
                Building <span className="text-gradient">Spatial Web</span> &amp; Resilient Systems
              </h1>
              <div className="h-8 flex items-center justify-center lg:justify-start">
                <motion.p
                  key={roleIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="text-base sm:text-lg font-mono text-cyan-300"
                >
                  &gt;_ {DEVELOPER_PROFILE.roles[roleIndex]}
                </motion.p>
              </div>
            </div>

            <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {DEVELOPER_PROFILE.bio}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <MagneticButton href="#projects" variant="primary" className="px-6 py-3 text-sm sm:text-base">
                <span>Explore 3D Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                onClick={onOpenResume}
                variant="secondary"
                className="px-5 py-3 text-sm sm:text-base"
              >
                <FileText className="w-4 h-4 text-cyan-300" />
                <span>View Resume</span>
              </MagneticButton>

              <MagneticButton
                href={DEVELOPER_PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                className="px-4 py-3 text-sm"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </MagneticButton>

              <MagneticButton
                href={DEVELOPER_PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                className="px-4 py-3 text-sm"
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </MagneticButton>
            </div>

            {/* Dynamic Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {DEVELOPER_PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel glass-panel-hover rounded-xl p-3.5 text-center lg:text-left border border-white/10"
                >
                  <div className="text-2xl font-bold font-display text-white">
                    {stat.value}
                    <span className="text-cyan-400">{stat.suffix}</span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 3D Interactive Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="lg:col-span-6 relative"
          >
            <div className="relative h-[360px] sm:h-[440px] lg:h-[540px] w-full rounded-3xl glass-panel border border-white/10 overflow-hidden shadow-2xl shadow-cyan-950/30">
              <HeroScene activeModel={activeModel} accentColor={accentHex} />

              {/* Top-left HUD badge */}
              <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/70 border border-white/10 text-[11px] font-mono text-slate-300 backdrop-blur-md">
                <Move3d className="w-3.5 h-3.5 text-cyan-400" />
                <span>Drag to Orbit 3D Model</span>
              </div>

              {/* Bottom 3D Model Switcher */}
              <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-center gap-2">
                {MODEL_OPTIONS.map((opt) => {
                  const active = activeModel === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setActiveModel(opt.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 backdrop-blur-md ${
                        active
                          ? 'bg-cyan-400 text-slate-950 font-semibold shadow-lg shadow-cyan-400/30 scale-105'
                          : 'bg-slate-950/75 text-slate-300 border border-white/10 hover:border-cyan-400/40 hover:text-white'
                      }`}
                    >
                      {opt.icon}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
