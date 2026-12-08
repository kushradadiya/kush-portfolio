import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Layers, Sparkles, X, ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { TiltSpotlightCard } from './ui/TiltSpotlightCard';
import { ProjectModelPreview } from './three/ProjectModelPreview';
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
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-400/25 text-xs font-mono text-cyan-300">
              <Layers className="w-3.5 h-3.5" />
              <span>INTERACTIVE 3D SHOWCASE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight">
              Featured <span className="text-gradient">Engineering</span> Work
            </h2>
            <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
              Each project pairs an interactive Three.js 3D artifact with production-grade full-stack architecture. Drag any 3D model or click a card for deep metrics.
            </p>
          </div>

          {/* Dynamic Category Filter */}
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

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <TiltSpotlightCard
                  spotlightColor={`${project.accentColor}26`}
                  className="h-full flex flex-col group"
                >
                  {/* 3D Preview Header */}
                  <div className="relative h-48 sm:h-52 w-full bg-gradient-to-b from-white/[0.04] to-transparent border-b border-white/10 overflow-hidden">
                    <ProjectModelPreview
                      preset={project.modelPreset}
                      accentColor={project.accentColor}
                      secondaryColor={project.secondaryColor}
                    />
                    <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/75 border border-white/10 text-[10px] font-mono text-slate-300">
                      <Sparkles className="w-3 h-3" style={{ color: project.accentColor }} />
                      <span>{project.category}</span>
                    </div>
                    {project.featured && (
                      <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/35 text-[10px] font-mono text-cyan-300">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold font-display text-white group-hover:text-cyan-300 transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-xs font-mono text-slate-400">{project.subtitle}</p>
                        </div>
                      </div>

                      <p className="text-sm text-slate-300/90 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Metrics */}
                      <div className="grid grid-cols-3 gap-2 pt-2">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-2 text-center"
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
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300 group-hover:border-cyan-400/30 transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="px-2 py-1 rounded-md text-[11px] font-mono text-slate-400">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="p-2 rounded-lg glass-panel border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel border border-white/10 text-xs font-mono text-cyan-300 hover:text-white hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{project.category === 'Games & Interactive' ? 'Play Live' : 'Live'}</span>
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-cyan-400 hover:text-slate-950 text-xs font-mono text-slate-200 transition-all duration-200"
                      >
                        <span>Inspect 3D</span>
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

      {/* Project Detail Modal */}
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
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl glass-panel border border-white/15 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-64 sm:h-72 bg-slate-950/60 border-b border-white/10">
                <ProjectModelPreview
                  preset={selectedProject.modelPreset}
                  accentColor={selectedProject.accentColor}
                  secondaryColor={selectedProject.secondaryColor}
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950/80 border border-white/15 text-slate-200 hover:text-white hover:border-cyan-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <span className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm font-mono text-slate-400">{selectedProject.subtitle}</p>
                </div>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {selectedProject.longDescription}
                </p>

                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3 text-center"
                    >
                      <div className="text-lg sm:text-xl font-bold font-display text-white">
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
                    <span>Source Code</span>
                  </MagneticButton>
                  <MagneticButton
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                    className="px-5 py-2.5 text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch Live Demo</span>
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
