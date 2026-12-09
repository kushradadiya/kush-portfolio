import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, FileText, ArrowDownRight, Move3d, Sparkles } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';
import { HeroScene } from './three/HeroScene';
import { MagneticButton } from './ui/MagneticButton';

interface HeroSectionProps {
  accentHex: string;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ accentHex, onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);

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
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[140px] opacity-20 transition-colors duration-700"
        style={{ background: accentHex }}
      />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[380px] h-[380px] rounded-full bg-violet-600/15 blur-[150px]" />

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Story Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Chapter Tag + Portrait */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="relative group shrink-0">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan-400 via-sky-400 to-violet-500 opacity-70 blur-sm group-hover:opacity-100 transition-all duration-300" />
                <img
                  src={DEVELOPER_PROFILE.avatar}
                  alt={DEVELOPER_PROFILE.name}
                  loading="eager"
                  className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-full object-cover border-2 border-white/25 photo-clarity group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  title="Available for Full-Time Roles"
                  className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#06080f]"
                />
              </div>

              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-400/25 text-[11px] font-mono text-cyan-300">
                  <Sparkles className="w-3 h-3" />
                  <span>CHAPTER 01 • THE BUILDER</span>
                </div>
                <div className="block text-xs font-mono text-emerald-300">
                  ● {DEVELOPER_PROFILE.availability}
                </div>
              </div>
            </div>

            {/* Story Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold font-display tracking-tight leading-[1.1]">
                Hi, I&apos;m <span className="text-gradient">{DEVELOPER_PROFILE.name}</span>.
                <span className="block text-slate-200 text-2xl sm:text-3xl xl:text-4xl mt-2 font-semibold">
                  Turning ideas into fast, human-centered software.
                </span>
              </h1>
              <div className="h-7 flex items-center justify-center lg:justify-start">
                <motion.p
                  key={roleIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="text-sm sm:text-base font-mono text-cyan-300"
                >
                  &gt;_ {DEVELOPER_PROFILE.roles[roleIndex]} • {DEVELOPER_PROFILE.location}
                </motion.p>
              </div>
            </div>

            <p className="text-slate-300/90 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              From writing my first lines of C &amp; Java in BCA (8.56 CGPA) to completing my MCA and shipping live healthcare AI, clinic management, and multiplayer web games on Cloudflare—here is the story of what I build.
            </p>

            {/* Action Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <MagneticButton href="#projects" variant="primary" className="px-6 py-3 text-sm sm:text-base">
                <span>Read My Case Studies</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton onClick={onOpenResume} variant="secondary" className="px-5 py-3 text-sm sm:text-base">
                <FileText className="w-4 h-4 text-cyan-300" />
                <span>Resume</span>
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

            {/* Quick Story Milestones */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {DEVELOPER_PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel glass-panel-hover rounded-xl p-3.5 text-center lg:text-left border border-white/10"
                >
                  <div className="text-xl sm:text-2xl font-bold font-display text-white">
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

          {/* Right: Single Signature 3D Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative h-[340px] sm:h-[420px] lg:h-[480px] w-full rounded-3xl glass-panel border border-white/10 overflow-hidden shadow-2xl shadow-cyan-950/25">
              <HeroScene activeModel="quantum" accentColor={accentHex} />
              <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/75 border border-white/10 text-[11px] font-mono text-slate-300 backdrop-blur-md whitespace-nowrap">
                <Move3d className="w-3.5 h-3.5 text-cyan-400" />
                <span>Drag to Orbit Signature 3D Core</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
