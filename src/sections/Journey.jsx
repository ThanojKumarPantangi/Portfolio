import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { personalInfo } from '../data/personalInfo';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Journey() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="journey" className="relative py-14 sm:py-20 bg-[#FAFAFA] dark:bg-[#08090D] border-t border-zinc-200 dark:border-white/5">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engineering Milestones"
          title="My Journey So Far."
          subtitle="Key software engineering milestones along the way."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-zinc-200 dark:border-white/12 space-y-8">
          {personalInfo.journey.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="relative"
            >
              <span className="absolute -left-[33px] sm:-left-[41px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border bg-white dark:bg-[#151923] border-[#8B5CF6]" />

              <div className="rounded-2xl bg-white dark:bg-[#151923]/80 border border-zinc-200 dark:border-white/10 p-6 hover:border-zinc-300 dark:hover:border-white/20 shadow-sm dark:shadow-none transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Compass className="w-4 h-4 text-[#8B5CF6]" />
                    <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-[#F5F5F5]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-lg bg-zinc-100 dark:bg-[#101218] border border-zinc-200 dark:border-white/10 px-2.5 py-1 font-mono text-[11px] text-[#2563EB] dark:text-[#3B82F6]">
                    {item.badge}
                  </span>
                </div>

                <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-[#A1A1AA]">
                  {item.organization}
                </p>
                <p className="mt-3 text-sm text-zinc-700 dark:text-[#D4D4D8] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

