import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Orbit } from 'lucide-react';
import { SKILLS, SkillItem } from '../data/portfolioData';
import { SkillOrbScene } from './three/SkillOrbScene';
import { TiltSpotlightCard } from './ui/TiltSpotlightCard';

type SkillCategoryFilter = 'All' | SkillItem['category'];
const SKILL_CATEGORIES: SkillCategoryFilter[] = ['All', 'Languages', 'Web & Tools', 'Core Concepts'];

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryFilter>('All');
  const [activeSkillName, setActiveSkillName] = useState<string | null>(SKILLS[1].name);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS;
    return SKILLS.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const activeSkill = useMemo(
    () => SKILLS.find((s) => s.name === activeSkillName) ?? SKILLS[0],
    [activeSkillName]
  );

  return (
    <section id="skills" className="relative py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-violet-400/30 text-xs font-mono text-violet-300">
            <Orbit className="w-3.5 h-3.5" />
            <span>3D TECH CONSTELLATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight">
            Interactive <span className="text-gradient">Skill Matrix</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Spin the 3D constellation or hover any skill card to inspect proficiency, years in production, and architecture focus.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3D Constellation Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl glass-panel border border-white/10 p-4 relative overflow-hidden">
              <SkillOrbScene
                activeSkillName={activeSkillName}
                onSelectSkill={(name) => setActiveSkillName(name)}
              />
              <div className="mt-2 rounded-2xl bg-slate-950/75 border border-white/10 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold font-display text-white">
                    {activeSkill.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-cyan-400/15 text-cyan-300 text-xs font-mono">
                    {activeSkill.years} • {activeSkill.level}%
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {activeSkill.description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Filterable Skill Cards */}
          <div className="lg:col-span-7 space-y-5">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredSkills.map((skill) => {
                const isSelected = activeSkillName === skill.name;
                return (
                  <div
                    key={skill.name}
                    onMouseEnter={() => setActiveSkillName(skill.name)}
                    onClick={() => setActiveSkillName(skill.name)}
                    className="cursor-pointer"
                  >
                    <TiltSpotlightCard
                      spotlightColor={`${skill.color}28`}
                      className={`p-4 transition-all ${
                        isSelected ? 'border-cyan-400/60 shadow-lg shadow-cyan-500/15' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <Cpu className="w-4 h-4" style={{ color: skill.color }} />
                          <h3 className="text-sm font-semibold font-display text-white">
                            {skill.name}
                          </h3>
                        </div>
                        <span className="text-xs font-mono text-slate-400">{skill.years}</span>
                      </div>

                      <p className="text-xs text-slate-400 mb-3 line-clamp-2">
                        {skill.description}
                      </p>

                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${skill.color}, #8b5cf6)`,
                          }}
                        />
                      </div>
                    </TiltSpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
