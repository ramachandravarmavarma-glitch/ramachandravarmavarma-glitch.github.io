import { Award, CheckCircle2, PlusCircle, ShieldCheck } from 'lucide-react';
import {
  achievements,
  achievementTemplates,
  showAchievementPlaceholders,
} from '../data/achievements';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

/**
 * Achievements & Hackathons section showing only verified records plus
 * clean editable placeholder slots for future certificates and competitions.
 */
export function Achievements() {
  return (
    <section id="achievements" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Achievements & Hackathons"
          title="Verified milestones &"
          highlight="room to grow"
          description="Only confirmed work from my profile and local project READMEs is listed here — zero fabricated certificates or awards."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="h-full">
              <article className="glass-card flex h-full flex-col rounded-3xl p-6 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-amber-500/25 border border-accent-emerald/35 text-accent-emerald">
                    <Award className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400 inline-flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3" />
                    Verified
                  </span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-purple">
                  {item.type} · {item.period}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-ink leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-subtle">
                  {item.organization}
                </p>

                <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
                  {item.description}
                </p>

                <div className="mt-4 pt-3 border-t border-line flex items-center gap-1.5 text-[11px] font-mono text-subtle">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>{item.verifiedNote}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Editable placeholder slots for adding future hackathons/certificates */}
        {showAchievementPlaceholders ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {achievementTemplates.map((slot, idx) => (
              <Reveal key={slot.label} delay={idx * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl border border-dashed border-line bg-surface p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-dashed border-accent-blue/45 text-accent-blue">
                    <PlusCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-ink">
                      Add {slot.label}
                    </h4>
                    <p className="mt-1 text-xs text-muted leading-relaxed">
                      {slot.hint}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
