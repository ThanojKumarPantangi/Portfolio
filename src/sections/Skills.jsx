import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import SkillCategory from '../components/SkillCategory';
import { skillCategories } from '../data/skills';

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="relative py-14 sm:py-20 bg-[#FAFAFA] dark:bg-[#08090D] border-t border-zinc-200 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Technologies I Work With."
          subtitle="Core languages, frameworks, databases, and infrastructure tools I use across full-stack, mobile, and backend projects."
        />

        {/* Interactive Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`rounded-xl px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-zinc-900 text-white dark:bg-[#F5F5F5] dark:text-[#08090D]'
                : 'bg-white dark:bg-[#151923] text-zinc-600 dark:text-[#A1A1AA] border border-zinc-200 dark:border-white/10 hover:text-zinc-900 dark:hover:text-[#F5F5F5]'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                activeFilter === cat.id
                  ? 'bg-zinc-900 text-white dark:bg-[#F5F5F5] dark:text-[#08090D]'
                  : 'bg-white dark:bg-[#151923] text-zinc-600 dark:text-[#A1A1AA] border border-zinc-200 dark:border-white/10 hover:text-zinc-900 dark:hover:text-[#F5F5F5]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => (
            <SkillCategory key={category.id} category={category} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

