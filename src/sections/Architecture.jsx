import { useState } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Globe, ShieldCheck, Server, Database, Boxes, ArrowDown } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ARCH_NODES = [
  {
    id: 'clients',
    layer: '01 / Edge & Clients',
    title: 'Client Applications',
    subtitle: 'Kotlin Android App & React Web Client',
    icon: Smartphone,
    accent: 'border-blue-500/40 bg-blue-500/10 text-blue-300',
    details:
      'In the Melodify ecosystem, a native Kotlin Android client (with local playback and audio caching) and a React web client communicate with the backend over HTTPS REST endpoints.',
    concepts: ['API Design', 'Client Caching', 'Responsive State'],
  },
  {
    id: 'gateway',
    layer: '02 / Routing & Security',
    title: 'API Gateway',
    subtitle: 'Unified Entrypoint • Request Routing • Auth Guard',
    icon: ShieldCheck,
    accent: 'border-violet-500/40 bg-violet-500/10 text-violet-300',
    details:
      'Centralizes ingress routing, CORS, request validation, and token verification before forwarding traffic to downstream domain services.',
    concepts: ['Authentication & Authorization', 'Reverse Proxy (Nginx)', 'Rate Limiting'],
  },
  {
    id: 'services',
    layer: '03 / Domain Microservices',
    title: 'Auth • User • Music • Playlist Services',
    subtitle: 'Independently Deployable Node.js / Express Services',
    icon: Server,
    accent: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
    details:
      'Each domain responsibility is isolated into its own service boundary so authentication, user profiles, music catalog/streaming, and playlists can evolve and scale independently.',
    concepts: ['Microservices Architecture', 'Distributed Service Communication', 'Containerization (Docker)'],
  },
  {
    id: 'data',
    layer: '04 / Persistence & Infra',
    title: 'Databases • Redis • External APIs',
    subtitle: 'MongoDB • Redis Cache • Kubernetes Orchestration',
    icon: Database,
    accent: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    details:
      'Service data is persisted in MongoDB, hot reads and session/token state benefit from Redis caching, and services are packaged with Docker for Kubernetes deployment.',
    concepts: ['Caching (Redis)', 'Deployment & Infrastructure', 'CI/CD Pipelines'],
  },
];

const ENGINEERING_PILLARS = [
  { label: 'API Design', desc: 'Predictable REST contracts, status semantics, and schema validation.' },
  { label: 'Microservices Architecture', desc: 'Bounded domain services demonstrated in Melodify.' },
  { label: 'Auth & Authorization', desc: 'JWT, refresh token rotation, OTP, and MFA flows.' },
  { label: 'Distributed Communication', desc: 'Clean service-to-service boundaries and async events.' },
  { label: 'Caching', desc: 'Redis-backed lookups and client-side audio/data caching.' },
  { label: 'Containerization & Infra', desc: 'Docker images, Kubernetes manifests, Nginx, and CI/CD.' },
];

export default function Architecture() {
  const [activeId, setActiveId] = useState('gateway');
  const reducedMotion = useReducedMotion();
  const activeNode = ARCH_NODES.find((n) => n.id === activeId) || ARCH_NODES[0];

  return (
    <section id="architecture" className="relative py-14 sm:py-20 bg-[#FAFAFA] dark:bg-[#08090D] border-t border-zinc-200 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="System Architecture"
          title="More Than Just Interfaces."
          subtitle="Exploring how modular backend services, gateways, caching layers, and container orchestration fit together—illustrated with Melodify's microservices architecture."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Vertical Flow Diagram */}
          <div className="lg:col-span-7 space-y-3">
            {ARCH_NODES.map((node, idx) => {
              const Icon = node.icon;
              const isActive = node.id === activeId;
              return (
                <div key={node.id} className="flex flex-col items-center">
                  <motion.button
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white dark:bg-[#151923] border-[#3B82F6]/60 shadow-[0_0_30px_rgba(59,130,246,0.12)]'
                        : 'bg-white/70 dark:bg-[#101218] border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl border ${node.accent}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA]">
                            {node.layer}
                          </span>
                          <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-[#F5F5F5]">
                            {node.title}
                          </h3>
                          <p className="text-xs text-zinc-600 dark:text-[#A1A1AA] mt-0.5">{node.subtitle}</p>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[11px] px-2.5 py-1 rounded-lg border ${
                          isActive
                            ? 'border-[#3B82F6]/50 text-[#2563EB] dark:text-[#3B82F6] bg-[#3B82F6]/10'
                            : 'border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-[#A1A1AA]'
                        }`}
                      >
                        {isActive ? 'Inspecting' : 'Inspect'}
                      </span>
                    </div>
                  </motion.button>

                  {idx < ARCH_NODES.length - 1 && (
                    <div className="flex flex-col items-center py-1.5" aria-hidden="true">
                      <div className="h-4 w-px bg-gradient-to-b from-[#3B82F6]/60 to-[#8B5CF6]/60" />
                      <ArrowDown className="w-3.5 h-3.5 text-[#8B5CF6]/80 -mt-1" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Node Inspector & Pillars */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white dark:bg-[#151923] border border-zinc-200 dark:border-white/10 p-6 sm:p-7 shadow-sm dark:shadow-none">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[#2563EB] dark:text-[#3B82F6]">
                  Architecture Inspector
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA]">
                  <Boxes className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  Example: Melodify
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-[#F5F5F5]">
                {activeNode.title}
              </h3>
              <p className="mt-2.5 text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                {activeNode.details}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeNode.concepts.map((concept) => (
                  <span
                    key={concept}
                    className="rounded-lg bg-zinc-100 dark:bg-[#101218] border border-zinc-200 dark:border-white/10 px-3 py-1 font-mono text-[11px] text-zinc-800 dark:text-[#E4E4E7]"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white dark:bg-[#101218] border border-zinc-200 dark:border-white/10 p-6 shadow-sm dark:shadow-none">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-4 h-4 text-[#3B82F6]" />
                <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-[#F5F5F5]">
                  Core Backend &amp; Infrastructure Principles
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ENGINEERING_PILLARS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-zinc-50 dark:bg-[#151923]/60 border border-zinc-200 dark:border-white/8 p-3"
                  >
                    <p className="text-xs font-semibold text-zinc-900 dark:text-[#F5F5F5]">{item.label}</p>
                    <p className="mt-1 text-[11px] text-zinc-600 dark:text-[#A1A1AA] leading-snug">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

