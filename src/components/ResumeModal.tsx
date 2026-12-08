import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { DEVELOPER_PROFILE, EXPERIENCES, PROJECTS, SKILLS } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3.5">
                <img
                  src={DEVELOPER_PROFILE.avatar}
                  alt={DEVELOPER_PROFILE.name}
                  className="w-12 h-12 rounded-2xl object-cover border border-cyan-400/40 photo-clarity"
                />
                <div>
                  <h3 className="text-2xl font-bold font-display text-white">
                    {DEVELOPER_PROFILE.name} — Resume
                  </h3>
                  <p className="text-xs font-mono text-cyan-300">{DEVELOPER_PROFILE.title}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={DEVELOPER_PROFILE.socials.resume}
                  download="Kush_Radadiya_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 text-xs font-semibold hover:opacity-95 transition-opacity"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={DEVELOPER_PROFILE.socials.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl glass-panel border border-white/15 text-slate-300 hover:text-white"
                  title="Open PDF in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-2 rounded-xl glass-panel border border-white/15 text-slate-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Links & Contact Row */}
            <div className="flex flex-wrap gap-2.5 text-xs font-mono text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                {DEVELOPER_PROFILE.location}
              </span>
              <a
                href={`tel:${DEVELOPER_PROFILE.socials.phone}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/50"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                {DEVELOPER_PROFILE.socials.phone}
              </a>
              <a
                href={DEVELOPER_PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/50"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
              <a
                href={DEVELOPER_PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-sky-400/50"
              >
                <Linkedin className="w-3.5 h-3.5 text-sky-400" />
                LinkedIn
              </a>
              <a
                href={`mailto:${DEVELOPER_PROFILE.socials.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-violet-400/50"
              >
                <Mail className="w-3.5 h-3.5 text-violet-400" />
                {DEVELOPER_PROFILE.socials.email}
              </a>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Professional Summary
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                {DEVELOPER_PROFILE.bio}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Education
              </h4>
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-semibold text-white text-sm">{exp.role}</span>
                    <span className="text-xs font-mono text-cyan-300">{exp.period}</span>
                  </div>
                  <p className="text-xs text-slate-400">{exp.company} • {exp.location}</p>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Key Projects
              </h4>
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-semibold text-white text-sm">{proj.title}</span>
                    <span className="text-xs font-mono text-emerald-300">{proj.subtitle}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{proj.longDescription}</p>
                </div>
              ))}
            </div>

            {/* Core Skills & Languages */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Technical Skills &amp; Languages
              </h4>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((s) => (
                  <span
                    key={s.name}
                    className="px-3 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-200"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
              <p className="text-xs font-mono text-slate-400 pt-1">
                Languages: {DEVELOPER_PROFILE.languagesSpoken.join(', ')}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
