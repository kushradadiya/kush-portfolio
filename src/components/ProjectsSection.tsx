import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, BookOpen, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { TiltSpotlightCard } from './ui/TiltSpotlightCard';
import { MagneticButton } from './ui/MagneticButton';

const CATEGORIES: ProjectCategory[] = ['All', 'Games & Interactive', 'AI & ML', 'Full-Stack & Web'];

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Story Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-400/25 text-xs font-mono text-cyan-300">
              <BookOpen className="w-3.5 h-3.5" />
              <span>CHAPTER 02 • SELECTED CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight">
              What I&apos;ve <span className="text-gradient">Built &amp; Shipped</span>
            </h2>
            <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
              Every project started with a real problem—from clinical triage and hospital operations to real-time browser games. Click any story to read the architecture and try it live.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 font-semibold shadow-lg shadow-cyan-500/25'
                      : 'glass-panel border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Story Cards Grid (Clean Editorial — No Heavy Per-Card 3D) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <TiltSpotlightCard
                  spotlightColor={`${project.accentColor}24`}
                  className="h-full flex flex-col group"
                >
                  {/* Story Banner Header */}
                  <div
                    className="relative px-6 pt-6 pb-5 border-b border-white/10 overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${project.accentColor}18 0%, ${project.secondaryColor}12 60%, transparent 100%)`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/70 border border-white/10 text-[11px] font-mono text-slate-200">
                        <Sparkles className="w-3 h-3" style={{ color: project.accentColor }} />
                        <span>{project.category}</span>
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        Case Study 0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-1">{project.subtitle}</p>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div className="space-y-4">
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Key Highlights */}
                      <div className="grid grid-cols-3 gap-2.5">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl bg-white/[0.03] border border-white/[0.07] px-3 py-2.5 text-center"
                          >
                            <div className="text-xs sm:text-sm font-bold font-display text-white">
                              {m.value}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 truncate">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300 group-hover:border-cyan-400/30 transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel border border-white/10 text-xs font-mono text-cyan-300 hover:text-white hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{project.category === 'Games & Interactive' ? 'Play Live' : 'Live Demo'}</span>
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-cyan-400 hover:text-slate-950 text-xs font-mono text-slate-200 transition-all duration-200"
                      >
                        <span>Read Story</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </TiltSpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Story Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl glass-panel border border-white/15 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div
                className="relative p-6 sm:p-8 border-b border-white/10"
                style={{
                  background: `linear-gradient(135deg, ${selectedProject.accentColor}22 0%, ${selectedProject.secondaryColor}18 100%)`,
                }}
              >
                <span className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-mono text-slate-300 mt-0.5">{selectedProject.subtitle}</p>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="absolute top-5 right-5 p-2 rounded-xl bg-slate-950/75 border border-white/15 text-slate-200 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    The Story &amp; Architecture
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                    {selectedProject.longDescription}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3 text-center"
                    >
                      <div className="text-base sm:text-lg font-bold font-display text-white">
                        {m.value}
                      </div>
                      <div className="text-xs font-mono text-slate-400">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <MagneticButton
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="secondary"
                    className="px-5 py-2.5 text-sm"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Source on GitHub</span>
                  </MagneticButton>
                  <MagneticButton
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                    className="px-5 py-2.5 text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch Live App</span>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
