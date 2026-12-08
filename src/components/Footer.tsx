import React from 'react';
import { Github, Linkedin, FileText, ArrowUp } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  return (
    <footer className="border-t border-white/10 bg-[#04060c] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm font-display font-semibold text-white">
            {DEVELOPER_PROFILE.name}
          </p>
          <p className="text-xs font-mono text-slate-400">
            Crafted with React, Three.js, Framer Motion &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={DEVELOPER_PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={DEVELOPER_PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-sky-400 hover:border-sky-400/50 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            aria-label="Resume"
            className="p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-all"
          >
            <FileText className="w-4 h-4" />
          </button>
          <a
            href="#hero"
            aria-label="Back to top"
            className="p-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200 hover:bg-cyan-400 hover:text-slate-950 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
