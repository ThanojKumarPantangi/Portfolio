import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const reducedMotion = useReducedMotion();
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl mb-9 ${alignment}`}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="h-px w-6 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-[#F5F5F5] leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

