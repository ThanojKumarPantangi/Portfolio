import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons';
import { personalInfo } from '../data/personalInfo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#08090D]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-semibold text-zinc-900 dark:text-[#F5F5F5]">
              {personalInfo.shortName}
            </p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-[#A1A1AA]">
              {personalInfo.title}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-white dark:bg-[#101218] border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#F5F5F5] hover:border-zinc-300 dark:hover:border-white/20 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-white dark:bg-[#101218] border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#F5F5F5] hover:border-zinc-300 dark:hover:border-white/20 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-white dark:bg-[#101218] border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#F5F5F5] hover:border-zinc-300 dark:hover:border-white/20 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-[#151923] border border-zinc-200 dark:border-white/10 px-3.5 py-2.5 text-xs font-medium text-zinc-900 dark:text-[#F5F5F5] hover:border-[#3B82F6]/50 transition-colors cursor-pointer"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-[#A1A1AA]">
          <p>Designed &amp; Built by Thanoj Kumar.</p>
          <p>&copy; {currentYear} {personalInfo.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
