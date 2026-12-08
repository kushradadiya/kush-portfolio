import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, FileText, Menu, X, Sparkles, Palette } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

export type AccentTheme = 'cyan' | 'violet' | 'emerald';

interface NavbarProps {
  accentTheme: AccentTheme;
  onChangeTheme: (theme: AccentTheme) => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills 3D', href: '#skills' },
  { label: 'Education', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ accentTheme, onChangeTheme, onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cycleTheme = () => {
    const order: AccentTheme[] = ['cyan', 'violet', 'emerald'];
    const next = order[(order.indexOf(accentTheme) + 1) % order.length];
    onChangeTheme(next);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 px-4 sm:px-6' : 'py-4 px-4 sm:px-8'
      }`}
    >
      <nav
        className={`mx-auto max-w-7xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-2xl shadow-black/40 border border-white/10 px-4 sm:px-6 py-2.5'
            : 'bg-transparent px-2 py-2'
        } flex items-center justify-between gap-4`}
      >
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <img
            src={DEVELOPER_PROFILE.avatar}
            alt={DEVELOPER_PROFILE.name}
            className="w-9 h-9 rounded-xl object-cover border border-cyan-400/40 photo-clarity shadow-lg shadow-cyan-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
          />
          <div className="hidden sm:block">
            <span className="font-display font-bold text-slate-100 tracking-tight group-hover:text-cyan-300 transition-colors">
              {DEVELOPER_PROFILE.name}
            </span>
            <span className="block text-[10px] font-mono text-slate-400 leading-none">
              {DEVELOPER_PROFILE.handle}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-xl p-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Socials, Theme & Resume */}
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={cycleTheme}
            title="Switch 3D Accent Theme"
            className="p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 hover:scale-105 transition-all"
          >
            <Palette className="w-4 h-4" />
          </button>

          <a
            href={DEVELOPER_PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={DEVELOPER_PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-sky-400 hover:border-sky-400/50 hover:-translate-y-0.5 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="btn-shimmer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 text-sm font-semibold shadow-md shadow-cyan-500/20 hover:shadow-cyan-400/40 hover:-translate-y-0.5 transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={cycleTheme}
            aria-label="Switch Theme"
            className="p-2 rounded-xl glass-panel border border-white/10 text-slate-200"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="p-2 rounded-xl glass-panel border border-white/10 text-slate-100"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 mx-auto max-w-7xl rounded-2xl glass-panel border border-white/15 p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-cyan-300 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-2">
              <a
                href={DEVELOPER_PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl glass-panel border border-white/10 text-xs font-medium text-slate-200"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={DEVELOPER_PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl glass-panel border border-white/10 text-xs font-medium text-sky-300"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 text-xs font-semibold"
              >
                <FileText className="w-4 h-4" />
                Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
