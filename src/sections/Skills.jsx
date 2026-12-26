import {
  BarChart3,
  BrainCircuit,
  Code2,
  Globe,
  Wrench,
} from 'lucide-react';
import { skillGroups } from '../data/skills';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

const ICON_MAP = {
  Code2,
  BrainCircuit,
  BarChart3,
  Globe,
  Wrench,
};

const LEVEL_STYLES = {
  Intermediate: 'border-sky-400/40 bg-sky-500/10 text-sky-400',
  'Beginner–Intermediate': 'border-indigo-400/40 bg-indigo-500/10 text-indigo-300',
  Beginner: 'border-slate-400/35 bg-slate-500/10 text-muted',
  Exploring: 'border-purple-400/40 bg-purple-500/10 text-purple-300',
};

/**
 * Categorized skill cards with honest level badges — zero fabricated percentages.
 */
export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Tools & fundamentals I"
          highlight="build with honestly"
          description="Grouped by domain at my real beginner-to-intermediate level — no inflated scores or fake percentage bars."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const Icon = ICON_MAP[group.icon] || Code2;
            const isWide = group.id === 'tools';
            return (
              <Reveal
                key={group.id}
                delay={idx * 0.06}
                className={`h-full min-w-0 ${isWide ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <div className="glass-card flex h-full flex-col rounded-3xl p-6 hover:-translate-y-1">
                  <div className="flex items-start gap-3.5 mb-5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${group.accent} text-white shadow-lg`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {group.title}
                      </h3>
                      <p className="text-xs text-subtle mt-0.5 leading-snug">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className={`flex-1 ${isWide ? 'grid gap-3 sm:grid-cols-2 content-start' : 'space-y-3'}`}>
                    {group.skills.map((skill) => {
                      const badgeStyle =
                        LEVEL_STYLES[skill.level] || 'border-line bg-surface text-muted';
                      return (
                        <li
                          key={skill.name}
                          className="rounded-2xl border border-line bg-surface-elevated px-3.5 py-2.5 transition-colors hover:border-accent-blue/35"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-ink">
                              {skill.name}
                            </span>
                            <span
                              className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${badgeStyle}`}
                            >
                              {skill.level}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-subtle leading-snug">
                            {skill.note}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
