import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Network, Cloud, Smartphone, Cpu } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { personalInfo } from '../data/personalInfo';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ICONS = [Code2, Server, Network, Cloud, Smartphone, Cpu];

export default function About() {
  const reducedMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <section id="about" className="relative py-10 sm:py-20 bg-[#F4F4F5] dark:bg-[#101218] border-t border-zinc-200 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Heading + Editorial Bio */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <SectionHeading eyebrow="About Me" title={personalInfo.about.heading} />
            <div className="-mt-4 space-y-4">
              {personalInfo.about.paragraphs.map((text, idx) => (
                <p key={idx} className="text-base sm:text-lg text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                  {text}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive Engineering Focus Matrix */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#151923]/80 border border-zinc-200 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-none"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA]">
                Engineering Focus Areas
              </span>
              <span className="font-mono text-xs text-[#3B82F6]">Interactive</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {personalInfo.about.highlights.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                const isSelected = selectedIdx === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50/70 dark:bg-[#08090D] border-[#3B82F6]/60 shadow-[0_0_24px_rgba(59,130,246,0.12)]'
                        : 'bg-zinc-50 dark:bg-[#101218]/70 border-zinc-200 dark:border-white/8 hover:border-zinc-300 dark:hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`w-4 h-4 ${
                          isSelected ? 'text-[#3B82F6]' : 'text-zinc-500 dark:text-[#A1A1AA]'
                        }`}
                      />
                      <span className="text-sm font-semibold text-zinc-900 dark:text-[#F5F5F5]">
                        {item.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl bg-zinc-50 dark:bg-[#08090D] border border-zinc-200 dark:border-white/10 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#7C3AED] dark:text-[#8B5CF6]">
                {personalInfo.about.highlights[selectedIdx].title}
              </p>
              <p className="mt-1.5 text-sm text-zinc-700 dark:text-[#D4D4D8] leading-relaxed">
                {personalInfo.about.highlights[selectedIdx].detail}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

