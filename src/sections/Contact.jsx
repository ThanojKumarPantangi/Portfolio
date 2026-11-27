import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/BrandIcons';
import SectionHeading from '../components/SectionHeading';
import MagneticButton from '../components/MagneticButton';
import { personalInfo } from '../data/personalInfo';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="contact" className="relative py-14 sm:py-20 bg-[#F4F4F5] dark:bg-[#101218] border-t border-zinc-200 dark:border-white/5 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 h-[380px] w-[620px] rounded-full bg-gradient-to-r from-[#3B82F6]/12 to-[#8B5CF6]/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have an Idea? Let's Build Something."
          subtitle="I'm always interested in connecting with developers, founders, recruiters, and people building interesting products."
          align="center"
        />

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white dark:bg-[#151923]/90 border border-zinc-200 dark:border-white/10 p-6 sm:p-10 shadow-xl dark:shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="rounded-2xl bg-zinc-50 dark:bg-[#101218] border border-zinc-200 dark:border-white/10 p-5">
              <Mail className="w-5 h-5 text-[#3B82F6] mb-3" />
              <p className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">Email</p>
              <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-[#F5F5F5] break-all">
                {personalInfo.email}
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-[#2563EB] dark:text-[#3B82F6] hover:text-[#3B82F6] dark:hover:text-[#60A5FA] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy address'}
              </button>
            </div>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-zinc-50 dark:bg-[#101218] border border-zinc-200 dark:border-white/10 hover:border-[#3B82F6]/50 p-5 transition-colors"
            >
              <Linkedin className="w-5 h-5 text-[#3B82F6] mb-3" />
              <p className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">LinkedIn</p>
              <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-[#F5F5F5] inline-flex items-center gap-1">
                thanojkumarpantangi
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 dark:text-[#A1A1AA] group-hover:text-zinc-900 dark:group-hover:text-[#F5F5F5]" />
              </p>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-zinc-50 dark:bg-[#101218] border border-zinc-200 dark:border-white/10 hover:border-[#8B5CF6]/50 p-5 transition-colors"
            >
              <Github className="w-5 h-5 text-[#8B5CF6] mb-3" />
              <p className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">GitHub</p>
              <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-[#F5F5F5] inline-flex items-center gap-1">
                ThanojKumarPantangi
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 dark:text-[#A1A1AA] group-hover:text-zinc-900 dark:group-hover:text-[#F5F5F5]" />
              </p>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(59,130,246,0.25)] hover:opacity-95 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              Email Me
            </MagneticButton>

            <MagneticButton
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 dark:bg-[#101218] border border-zinc-200 dark:border-white/12 hover:border-zinc-300 dark:hover:border-white/25 px-6 py-3.5 text-sm font-semibold text-zinc-900 dark:text-[#F5F5F5] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#3B82F6]" />
              LinkedIn
            </MagneticButton>

            <MagneticButton
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 dark:bg-[#101218] border border-zinc-200 dark:border-white/12 hover:border-zinc-300 dark:hover:border-white/25 px-6 py-3.5 text-sm font-semibold text-zinc-900 dark:text-[#F5F5F5] transition-colors"
            >
              <Github className="w-4 h-4 text-[#8B5CF6]" />
              GitHub
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
