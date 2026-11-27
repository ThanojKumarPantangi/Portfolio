import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers, Play, CheckCircle2, Users, Utensils } from 'lucide-react';
import { GithubIcon as Github } from './BrandIcons';
import { useReducedMotion } from '../hooks/useReducedMotion';

function ProjectMockup({ type, accentColor }) {
  if (type === 'smartq') {
    return (
      <div className="relative h-full w-full rounded-xl bg-[#0B0E14] border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-[11px] text-cyan-300">LIVE QUEUE • OPD-01</span>
          </div>
          <span className="rounded-md bg-cyan-500/10 border border-cyan-500/25 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
            Socket.IO Sync
          </span>
        </div>

        <div className="my-3 space-y-2">
          {[
            { token: 'A-104', role: 'Priority', status: 'In Consultation', active: true },
            { token: 'A-105', role: 'Standard', status: 'Next in Queue', active: false },
            { token: 'A-106', role: 'Follow-up', status: 'Checked In', active: false },
          ].map((row) => (
            <div
              key={row.token}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs border ${
                row.active
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-[#F5F5F5]'
                  : 'bg-[#151923]/70 border-white/5 text-[#A1A1AA]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono font-semibold text-cyan-300">{row.token}</span>
                <span>{row.role}</span>
              </div>
              <span className="font-mono text-[10px]">{row.status}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA]">
          <span>MFA + Trusted Devices</span>
          <span className="text-cyan-400">Redis + JWT</span>
        </div>
      </div>
    );
  }

  if (type === 'melodify') {
    return (
      <div className="relative h-full w-full rounded-xl bg-[#0D0B14] border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-violet-300">MELODIFY • STREAM</span>
          <span className="rounded-md bg-violet-500/15 border border-violet-500/30 px-2 py-0.5 font-mono text-[10px] text-violet-300">
            Android + Microservices
          </span>
        </div>

        <div className="my-3 flex items-center gap-3.5 rounded-xl bg-[#151923]/80 border border-white/10 p-3">
          <div className="h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br from-violet-500 via-fuchsia-500 to-blue-600 flex items-center justify-center shadow-lg">
            <Play className="w-5 h-5 text-white fill-white" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#F5F5F5] truncate">Midnight Architecture</p>
            <p className="text-[11px] text-[#A1A1AA] truncate">Cached Audio • Lossless Stream</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          {['Auth Svc', 'Music Svc', 'Playlist Svc'].map((svc) => (
            <div
              key={svc}
              className="rounded-lg bg-[#151923] border border-white/8 py-1.5 font-mono text-[10px] text-violet-200"
            >
              {svc}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'bulkbuy') {
    return (
      <div className="relative h-full w-full rounded-xl bg-[#120F0A] border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono text-[11px] text-amber-300">VENDOR POOL #12</span>
          </div>
          <span className="rounded-md bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 font-mono text-[10px] text-amber-300">
            Firestore Live
          </span>
        </div>

        <div className="my-3 space-y-2">
          <div className="rounded-lg bg-[#1A1610] border border-amber-500/20 p-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-[#F5F5F5] truncate">Wholesale Cooking Oil (50L)</span>
              <span className="font-mono text-amber-300 shrink-0">Group Active</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-amber-500 to-orange-400" />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#151923]/70 border border-white/5 px-3 py-2 text-[11px] text-[#A1A1AA]">
            <span>Coordinated Vendor Orders</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA]">
          <span>React + TypeScript</span>
          <span className="text-amber-300">Firebase</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full rounded-xl bg-[#130C10] border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Utensils className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] text-rose-300">SNACKSTACK • RECIPES</span>
        </div>
        <span className="rounded-md bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 font-mono text-[10px] text-rose-300">
          Express + SMTP
        </span>
      </div>

      <div className="my-3 grid grid-cols-2 gap-2.5">
        {[
          { title: 'Homemade Pasta', tag: 'Saved Recipe' },
          { title: 'Spiced Ramen', tag: 'Quick Prep' },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-lg bg-[#1C1217] border border-rose-500/20 p-2.5"
          >
            <div
              className="h-10 rounded-md mb-2"
              style={{
                background: `linear-gradient(135deg, ${accentColor}33, rgba(255,255,255,0.04))`,
              }}
            />
            <p className="text-[11px] font-medium text-[#F5F5F5] truncate">{card.title}</p>
            <p className="text-[10px] font-mono text-rose-300/80">{card.tag}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA]">
        <span>Recipe Discovery</span>
        <span className="text-rose-300">Nodemailer API</span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index, onSelect }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current || window.innerWidth < 1024) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 5,
      rotateY: x * 5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 0.2s ease-out',
            }
      }
      className={`group relative rounded-2xl sm:rounded-3xl bg-white dark:bg-[#151923]/90 border border-zinc-200 dark:border-white/10 ${project.borderGlow} shadow-sm dark:shadow-none overflow-hidden transition-colors`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accentGradient} opacity-25 dark:opacity-60 group-hover:opacity-45 dark:group-hover:opacity-100 transition-opacity duration-500`}
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 p-4 sm:p-8 items-center">
        {/* Left: Content */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-3.5 sm:space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-2.5 sm:mb-3">
              <span className={`inline-flex items-center rounded-full border px-2.5 sm:px-3 py-0.5 sm:py-1 font-mono text-[10px] sm:text-[11px] ${project.badgeClass}`}>
                {project.category}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-3xl font-semibold text-zinc-900 dark:text-[#F5F5F5] tracking-tight">
              {project.name}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-[#A1A1AA] mt-0.5">
              {project.subtitle}
            </p>
            <p className="mt-2.5 sm:mt-4 text-xs sm:text-base text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
              {project.description}
            </p>
          </div>

          <ul className="space-y-1 sm:space-y-1.5">
            {project.features.slice(0, 3).map((feat) => (
              <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700 dark:text-[#D4D4D8]">
                <span
                  className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: project.accentColor }}
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-zinc-100 dark:bg-[#101218] border border-zinc-200 dark:border-white/10 px-2 sm:px-2.5 py-0.5 sm:py-1 font-mono text-[10px] sm:text-[11px] text-zinc-800 dark:text-[#E4E4E7]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium transition-all ${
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

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-transparent hover:bg-zinc-100 dark:hover:bg-white/5 border border-zinc-200 dark:border-white/10 px-3 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              View Project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Illustrative UI Preview */}
        <div className="lg:col-span-5">
          <div className="relative rounded-xl sm:rounded-2xl bg-[#08090D]/80 border border-white/10 p-2 sm:p-2.5 shadow-2xl group-hover:scale-[1.015] transition-transform duration-500">
            <div className="flex items-center justify-between px-2 pb-1.5 sm:pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                UI Preview
              </span>
            </div>
            <div className="h-52 sm:h-64">
              <ProjectMockup type={project.previewType} accentColor={project.accentColor} />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
