import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/BrandIcons';
import { personalInfo } from '../data/personalInfo';
import MagneticButton from '../components/MagneticButton';
import HeroFallback from '../three/HeroFallback';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollProgress } from '../hooks/useScrollProgress';

const HeroScene = lazy(() => import('../three/HeroScene'));

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const { progress } = useScrollProgress();
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const check = () => {
      const isLargeDevice = window.innerWidth >= 1024;
      setEnable3D(isLargeDevice && !reducedMotion);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [reducedMotion]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative lg:min-h-[90vh] flex items-center pt-24 pb-10 lg:pb-12 overflow-hidden bg-[#FAFAFA] dark:bg-[#08090D]"
    >
      {/* Subtle ambient gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#3B82F6]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-[460px] w-[460px] rounded-full bg-[#8B5CF6]/12 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <p className="font-mono text-sm sm:text-base text-[#2563EB] dark:text-[#3B82F6] mb-3">
                {personalInfo.hero.greeting}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-bold tracking-tight text-zinc-900 dark:text-[#F5F5F5] leading-[1.06]">
                {personalInfo.hero.headlineLine1}
                <br />
                <span className="bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#7C3AED] dark:from-[#3B82F6] dark:via-[#60A5FA] dark:to-[#8B5CF6] bg-clip-text text-transparent">
                  {personalInfo.hero.headlineLine2}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-[#A1A1AA] leading-relaxed"
            >
              {personalInfo.hero.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(59,130,246,0.28)] hover:opacity-95 transition-opacity cursor-pointer"
              >
                Explore My Work
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-[#151923] border border-zinc-200 dark:border-white/12 hover:border-zinc-300 dark:hover:border-white/25 px-6 py-3.5 text-sm font-semibold text-zinc-900 dark:text-[#F5F5F5] shadow-sm dark:shadow-none transition-colors cursor-pointer"
              >
                Let&apos;s Connect
              </MagneticButton>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex items-center gap-3 pt-3"
            >
              <span className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA] mr-1">Connect</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-white dark:bg-[#101218] border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#F5F5F5] hover:border-[#3B82F6]/50 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-white dark:bg-[#101218] border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#F5F5F5] hover:border-[#3B82F6]/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl bg-white dark:bg-[#101218] border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#F5F5F5] hover:border-[#3B82F6]/50 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right: 3D Scene (Large Devices Only) */}
          <div className="hidden lg:flex lg:col-span-5 relative items-center justify-center">
            {enable3D ? (
              <Suspense fallback={<HeroFallback />}>
                <HeroScene scrollProgress={progress} />
              </Suspense>
            ) : (
              <HeroFallback />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
