import { useState } from 'react';
import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode,
  Globe,
  HardDrive,
  Layers,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SKILLS_DATA, type SkillCategory } from '../data/portfolioData';

type FilterTab = 'All' | SkillCategory;

const FILTER_TABS: FilterTab[] = ['All', 'Programming', 'Frontend', 'Database'];

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  'c-lang': Cpu,
  python: Terminal,
  html: FileCode,
  css: Layers,
  javascript: Braces,
  react: Globe,
  sql: Database,
  mysql: HardDrive,
  supabase: Code2,
};

const CATEGORY_ORDER: SkillCategory[] = ['Programming', 'Frontend', 'Database'];

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');

  const visibleCategories =
    activeTab === 'All' ? CATEGORY_ORDER : CATEGORY_ORDER.filter((cat) => cat === activeTab);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#08090d] py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#60a5fa]">Technical Skills</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Core Engineering Stack
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Organized across foundational programming languages, modern frontend development, and
              relational database technologies.
            </p>
          </div>

          {/* Interactive Category Segmented Filter */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0d0e14] p-1 shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="mt-12 space-y-10">
          {visibleCategories.map((category) => {
            const categorySkills = SKILLS_DATA.filter((skill) => skill.category === category);
            const isDatabase = category === 'Database';
            const isFrontend = category === 'Frontend';

            return (
              <div key={category}>
                <div className="mb-4 flex items-baseline justify-between border-b border-white/[0.07] pb-3">
                  <h3 className="font-display text-lg font-semibold text-white">{category}</h3>
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {categorySkills.length} {categorySkills.length === 1 ? 'technology' : 'technologies'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {categorySkills.map((skill, idx) => {
                    const Icon = SKILL_ICON_MAP[skill.id] ?? Code2;
                    return (
                      <motion.div
                        key={skill.id}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          duration: 0.3,
                          delay: idx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0d0e14] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3b82f6]/45 hover:bg-[#12141e]"
                      >
                        <div>
                          <div className="mb-4 flex items-center justify-between">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 ${
                                isDatabase
                                  ? 'bg-[#8b5cf6]/12 text-[#a78bfa] group-hover:bg-[#8b5cf6]/20'
                                  : isFrontend
                                    ? 'bg-[#3b82f6]/12 text-[#60a5fa] group-hover:bg-[#3b82f6]/20'
                                    : 'bg-gradient-to-br from-[#3b82f6]/15 to-[#8b5cf6]/15 text-[#93c5fd] group-hover:from-[#3b82f6]/25 group-hover:to-[#8b5cf6]/25'
                              }`}
                            >
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <span className="text-xs font-medium text-zinc-500">
                              {skill.category}
                            </span>
                          </div>

                          <h4 className="font-display text-lg font-bold text-white">
                            {skill.name}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                            {skill.summary}
                          </p>
                        </div>

                        <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs font-medium text-zinc-500">
                          {skill.focus}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
