import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function SkillCategory({ category, index = 0 }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl bg-white dark:bg-[#151923]/80 border border-zinc-200 dark:border-white/10 p-6 hover:border-zinc-300 dark:hover:border-white/20 shadow-sm dark:shadow-none transition-colors"
    >
      <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${category.accent} mb-5`} />
      <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-[#F5F5F5]">
        {category.name}
      </h3>
      <p className="mt-1 text-xs text-zinc-600 dark:text-[#A1A1AA]">
        {category.tagline}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-50 dark:bg-[#101218] border border-zinc-200 dark:border-white/8 px-3 py-1.5 text-xs text-zinc-900 dark:text-[#F5F5F5] hover:border-[#3B82F6]/50 transition-all"
          >
            <span className="font-medium">{skill.name}</span>
            <span className="text-[10px] font-mono text-zinc-500 dark:text-[#A1A1AA] hidden sm:inline">
              {skill.tag}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

