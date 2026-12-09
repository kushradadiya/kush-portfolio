import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers } from 'lucide-react';
import { SKILLS, SkillItem } from '../data/portfolioData';
import { TiltSpotlightCard } from './ui/TiltSpotlightCard';

type SkillCategoryFilter = 'All' | SkillItem['category'];
const SKILL_CATEGORIES: SkillCategoryFilter[] = ['All', 'Languages', 'Web & Tools', 'Core Concepts'];

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryFilter>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS;
    return SKILLS.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="relative py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-violet-400/30 text-xs font-mono text-violet-300">
              <Layers className="w-3.5 h-3.5" />
              <span>CHAPTER 03 • THE TOOLKIT</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight">
              Skills Behind <span className="text-gradient">The Craft</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
              From systems fundamentals in C, C++, and Core Java to modern React, Tailwind CSS, Firebase, and Python Machine Learning.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-cyan-400 text-slate-950 font-semibold shadow-md shadow-cyan-500/25'
                    : 'glass-panel border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <TiltSpotlightCard spotlightColor={`${skill.color}24`} className="p-5 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 shrink-0" style={{ color: skill.color }} />
                      <h3 className="text-sm font-semibold font-display text-white">
                        {skill.name}
                      </h3>
                    </div>
                  </div>
                  <span className="inline-block text-[10px] font-mono text-slate-400 mb-2">
                    {skill.years} • {skill.level}%
                  </span>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {skill.description}
                  </p>
                </div>

                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${skill.color}, #8b5cf6)` }}
                  />
                </div>
              </TiltSpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
