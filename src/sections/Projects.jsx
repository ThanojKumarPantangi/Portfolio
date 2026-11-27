import { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon as Github } from '../components/BrandIcons';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-14 sm:py-20 bg-[#F4F4F5] dark:bg-[#101218] border-t border-zinc-200 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Selected Works."
          subtitle="Things I've designed, engineered, and brought to life."
        />

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.name} Details`}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#151923] border border-zinc-200 dark:border-white/15 p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className={`inline-flex rounded-full border px-3 py-1 font-mono text-[11px] ${selectedProject.badgeClass}`}>
                  {selectedProject.category}
                </span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-[#F5F5F5]">
                  {selectedProject.name} — {selectedProject.subtitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="p-2 rounded-xl bg-zinc-100 dark:bg-[#101218] border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#F5F5F5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#3B82F6] mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                {selectedProject.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-[#E4E4E7]">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: selectedProject.accentColor }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#3B82F6] mb-3">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-zinc-100 dark:bg-[#101218] border border-zinc-200 dark:border-white/10 px-3 py-1.5 font-mono text-xs text-zinc-900 dark:text-[#F5F5F5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-200 dark:border-white/10 flex flex-wrap gap-3">
              {selectedProject.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                    link.type === 'live'
                      ? 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-[#F5F5F5] dark:text-[#08090D] dark:hover:bg-white'
                      : 'bg-zinc-100 dark:bg-[#101218] border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-[#F5F5F5] hover:border-zinc-300 dark:hover:border-white/25'
                  }`}
                >
                  {link.type === 'github' ? (
                    <Github className="w-3.5 h-3.5" />
                  ) : (
                    <ExternalLink className="w-3.5 h-3.5" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
