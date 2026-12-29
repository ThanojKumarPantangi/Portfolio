import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Cloud, Database, Globe, Layers, Server, Zap } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SERVICE_NODES = [
  { id: 'gateway', label: 'API Gateway', icon: Globe },
  { id: 'services', label: 'Microservices', icon: Server },
  { id: 'cache', label: 'Redis Cache', icon: Zap },
  { id: 'storage', label: 'Cloud Data', icon: Database },
];

const PULSE_PATHS = [
  { x: 24, delay: 0 },
  { x: 50, delay: 0.7 },
  { x: 76, delay: 1.4 },
];

export default function CloudArchitectureStack() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const [allowParallax, setAllowParallax] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 20, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-16, -2]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [16, 4]);

  useEffect(() => {
    const check = () => {
      const finePointer = window.matchMedia('(pointer: fine)').matches;
      setAllowParallax(finePointer && window.innerWidth >= 1024 && !reducedMotion);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [reducedMotion]);

  const handleMouseMove = (e) => {
    if (!allowParallax || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[440px] mx-auto select-none"
      style={{ perspective: 1100 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_60%,transparent_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-blue-500/12 dark:bg-violet-600/20 blur-3xl"
      />

      <motion.div
        style={{
          rotateX: allowParallax ? rotateX : 10,
          rotateY: allowParallax ? rotateY : -10,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex flex-col gap-5 sm:gap-6 py-4"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full z-0"
        >
          {PULSE_PATHS.map((line) => (
            <g key={line.x}>
              <line
                x1={line.x}
                y1="14"
                x2={line.x}
                y2="86"
                className="stroke-indigo-400/70 dark:stroke-indigo-400/30"
                strokeWidth="0.7"
                strokeDasharray="2 2"
              />
              {!reducedMotion && (
                <motion.circle
                  cx={line.x}
                  r="1.25"
                  className="fill-blue-600 dark:fill-violet-400"
                  initial={{ cy: 16, opacity: 0 }}
                  animate={{ cy: [16, 84], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 2.6,
                    delay: line.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              )}
            </g>
          ))}
        </svg>

        <motion.div
          style={{ transform: 'translateZ(24px)' }}
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={
            reducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -5, 0] }
          }
          transition={
            reducedMotion
              ? { duration: 0.3 }
              : {
                  opacity: { duration: 0.5, delay: 0.08 },
                  y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
                }
          }
          className="relative z-10 rounded-2xl bg-white/95 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200 border-b-2 border-r-2 border-b-slate-300/90 border-r-slate-300/80 dark:border-indigo-400/25 p-4 sm:p-5 shadow-[0_18px_38px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_40px_rgba(15,23,42,0.55)]"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 dark:bg-indigo-500/15 border border-blue-200/80 dark:border-indigo-400/25 text-blue-600 dark:text-indigo-400">
                <Layers className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Client &amp; Edge Layer
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Web • Android • Real-Time UI
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-600/80 dark:bg-indigo-500/80" />
              <span className="h-2 w-2 rounded-full bg-indigo-500/60 dark:bg-violet-500/60" />
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ transform: 'translateZ(12px)' }}
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={
            reducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, 5, 0] }
          }
          transition={
            reducedMotion
              ? { duration: 0.3 }
              : {
                  opacity: { duration: 0.5, delay: 0.16 },
                  y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                }
          }
          className="relative z-10 rounded-2xl bg-white/95 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200 border-b-2 border-r-2 border-b-slate-300/90 border-r-slate-300/80 dark:border-indigo-400/25 p-4 sm:p-5 shadow-[0_18px_38px_rgba(37,99,235,0.08)] dark:shadow-[0_12px_40px_rgba(79,70,229,0.18)]"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-blue-600 dark:text-indigo-400">
              API &amp; Microservices Mesh
            </span>
            <span className="h-1.5 w-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-indigo-500 dark:to-violet-600" />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {SERVICE_NODES.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.id}
                  className="flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 px-3 py-2.5"
                >
                  <Icon className="w-3.5 h-3.5 shrink-0 text-blue-600 dark:text-indigo-400" />
                  <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200 truncate">
                    {node.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          style={{ transform: 'translateZ(0px)' }}
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={
            reducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -4, 0] }
          }
          transition={
            reducedMotion
              ? { duration: 0.3 }
              : {
                  opacity: { duration: 0.5, delay: 0.24 },
                  y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
                }
          }
          className="relative z-10 rounded-2xl bg-white/95 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200 border-b-2 border-r-2 border-b-slate-300/90 border-r-slate-300/80 dark:border-violet-400/20 p-4 sm:p-5 shadow-[0_18px_38px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_40px_rgba(15,23,42,0.55)]"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 dark:bg-violet-500/15 border border-indigo-200/80 dark:border-violet-400/25 text-indigo-600 dark:text-violet-400">
                <Cloud className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Cloud &amp; Persistence
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Docker • Kubernetes • Databases
                </p>
              </div>
            </div>
            <span className="rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2 py-1 font-mono text-[10px] text-slate-700 dark:text-slate-300">
              CI/CD
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
