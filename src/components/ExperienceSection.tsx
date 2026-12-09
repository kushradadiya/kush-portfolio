import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { TiltSpotlightCard } from './ui/TiltSpotlightCard';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center space-y-3 mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-emerald-400/30 text-xs font-mono text-emerald-300">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CHAPTER 04 • THE JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight">
            From <span className="text-gradient">Foundations</span> to Production
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            MCA Final Year student &amp; BCA graduate (8.56 CGPA) from Silver Oak University, Ahmedabad.
          </p>
        </motion.div>

        <div className="relative space-y-8 before:absolute before:left-4 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400 before:via-violet-500 before:to-transparent">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative pl-11 sm:pl-16"
            >
              {/* Timeline Node */}
              <div className="absolute left-[9px] sm:left-[17px] top-6 w-3.5 h-3.5 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20 shadow-lg shadow-cyan-400/50" />

              <TiltSpotlightCard className="p-5 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-cyan-300">{exp.company}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-violet-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-4">{exp.summary}</p>

                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300/90">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </TiltSpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
