import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FlaskConical, Play } from 'lucide-react';
import { DEMO_MAP, DEMO_PROJECT_IDS } from '../components/demos/DemoRegistry';
import { projects } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

/**
 * Interactive Live Demo Hub where recruiters and visitors can test real algorithms,
 * exact EstateAI OLS weights, FSPL math, Candidate Elimination, and Sentiment previews.
 */
export function LiveDemos({ onSelectProject }) {
  const [activeId, setActiveId] = useState(DEMO_PROJECT_IDS[0]);
  const activeDemo = DEMO_MAP[activeId];
  const activeProject = projects.find((p) => p.id === activeId);
  const ActiveComponent = activeDemo?.Component;

  return (
    <section id="demos" className="relative overflow-x-clip py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-[110px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Interactive Demos"
          title="Try live browser"
          highlight="mini-labs right here"
          description="All 19 projects include interactive browser mini-labs — try algorithms, real ML weights, multi-supplier optimization, voting locks, and source code previews."
        />

        <Reveal>
          <div className="glass-card overflow-hidden rounded-3xl">
            {/* Sliding tab bar */}
            <div className="border-b border-line bg-surface-elevated p-3 sm:p-4">
              <div
                role="tablist"
                aria-label="Choose interactive demo"
                className="flex flex-wrap gap-2"
              >
                {DEMO_PROJECT_IDS.map((id) => {
                  const demo = DEMO_MAP[id];
                  const proj = projects.find((p) => p.id === id);
                  const active = activeId === id;
                  return (
                    <button
                      key={id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActiveId(id)}
                      className={`relative isolate inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                        active ? 'text-white' : 'text-muted hover:text-ink border border-line bg-surface'
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="live-demo-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600 shadow-glow"
                        />
                      ) : null}
                      <Play className="relative z-10 h-3 w-3 shrink-0" />
                      <span className="relative z-10">{proj?.title || demo.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active demo stage with smooth crossfade + slide transition */}
            <div className="p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-8 lg:grid-cols-12 lg:items-start"
                >
                  {/* Demo context sidebar */}
                  <div className="lg:col-span-4 space-y-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/35 bg-accent-cyan/10 px-3 py-1 font-mono text-[11px] font-medium text-accent-cyan">
                      <FlaskConical className="h-3.5 w-3.5" />
                      {activeDemo?.label}
                    </span>

                    <h3 className="font-display text-2xl font-bold text-ink">
                      {activeProject?.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {activeDemo?.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeProject?.tech?.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-[10.5px] text-ink/90"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {activeProject ? (
                      <button
                        type="button"
                        onClick={() => onSelectProject(activeProject, 'overview')}
                        className="btn-ghost mt-2 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                      >
                        Inspect Project Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    ) : null}
                  </div>

                  {/* Interactive widget */}
                  <div className="lg:col-span-8 rounded-2xl border border-line bg-surface-elevated p-4 sm:p-6">
                    {ActiveComponent ? <ActiveComponent /> : null}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
