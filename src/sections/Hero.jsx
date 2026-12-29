import { motion } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/BrandIcons';
import CloudArchitectureStack from '../components/CloudArchitectureStack';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Hero() {
  const reducedMotion = useReducedMotion();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      style={{ backgroundColor: 'var(--hero-bg)' }}
      className="relative lg:min-h-[88vh] flex items-center pt-24 pb-14 lg:pt-28 lg:pb-16 overflow-hidden"
    >
      <div
        aria-hidden="true"
        style={{ backgroundImage: 'var(--hero-wash)' }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10">
          <div className="order-1 lg:col-span-7 space-y-5">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold tracking-tight text-[#475569] dark:text-[#A5B4C8] mb-3">
                Hi, I&apos;m{' '}
                <span className="text-[#0F172A] dark:text-[#F8FAFC]">
                  Thanoj Kumar Pantangi
                </span>
                .
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.35rem] font-bold tracking-tight leading-[1.12] text-[#0F172A] dark:text-[#F8FAFC]">
                Building Digital Experiences.
                <br />
                Engineering{' '}
                <span className="bg-gradient-to-r from-[#4F46E5] to-[#7E22CE] dark:from-[#818CF8] dark:to-[#C084FC] bg-clip-text text-transparent">
                  Scalable
                </span>{' '}
                Systems.
              </h1>
            </motion.div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#475569] dark:text-[#A5B4C8]"
            >
              Full-Stack &amp; Cloud-Native Software Engineer building resilient web apps, distributed backend systems, and seamless user interfaces.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <motion.button
                type="button"
                onClick={() => scrollTo('projects')}
                whileHover={reducedMotion ? undefined : { y: -1 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#6D28D9] hover:from-[#4338CA] hover:to-[#5B21B6] dark:from-[#6D28D9] dark:to-[#4F46E5] dark:hover:from-[#7C3AED] dark:hover:to-[#6366F1] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(79,70,229,0.35)] dark:shadow-[0_10px_28px_-8px_rgba(109,40,217,0.45)] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] dark:focus-visible:outline-[#818CF8]"
              >
                Explore My Work
                <ArrowDownRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollTo('contact')}
                whileHover={reducedMotion ? undefined : { y: -1 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] hover:border-[#818CF8] bg-[#FFFFFF] hover:bg-[#F1F5F9] dark:border-[rgba(226,232,240,0.16)] dark:hover:border-[rgba(167,139,250,0.45)] dark:bg-[rgba(255,255,255,0.04)] dark:hover:bg-[rgba(255,255,255,0.08)] backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] dark:focus-visible:outline-[#818CF8]"
              >
                Let&apos;s Connect
              </motion.button>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="pt-6 border-t border-[rgba(15,23,42,0.12)] dark:border-[rgba(148,163,184,0.18)] w-fit flex items-center gap-5"
            >
              <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#64748B] dark:text-[#94A3B8]">
                Connect
              </span>
              <a
                href="https://github.com/ThanojKumarPantangi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-sm text-[#334155] dark:text-[#CBD5E1] hover:text-[#4F46E5] dark:hover:text-[#C4B5FD] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] dark:focus-visible:outline-[#818CF8]"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/thanojkumarpantangi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-sm text-[#334155] dark:text-[#CBD5E1] hover:text-[#4F46E5] dark:hover:text-[#C4B5FD] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] dark:focus-visible:outline-[#818CF8]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:thanojpantangi@gmail.com"
                aria-label="Email"
                className="rounded-sm text-[#334155] dark:text-[#CBD5E1] hover:text-[#4F46E5] dark:hover:text-[#C4B5FD] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] dark:focus-visible:outline-[#818CF8]"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          <div className="order-2 lg:col-span-5 flex items-center justify-center">
            <CloudArchitectureStack />
          </div>
        </div>
      </div>
    </section>
  );
}
