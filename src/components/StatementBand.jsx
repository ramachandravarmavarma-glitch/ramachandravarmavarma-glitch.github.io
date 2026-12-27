import { DraftFrame } from './DraftFrame';
import { Reveal } from './Reveal';

/**
 * Dramatic editorial manifesto callout band echoing the reference video's
 * high-impact kinetic typography moment — grounded in Rama's real 19 GitHub repos.
 */
export function StatementBand() {
  return (
    <section className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-amber-400 mb-3">
              Engineering Mindset
            </p>
            <h2 className="font-condensed text-6xl sm:text-7xl lg:text-[6.2rem] font-extrabold italic uppercase leading-[0.88] tracking-tight">
              <span className="text-ink block">Less Talk.</span>
              <span className="text-gradient block">More Builds.</span>
              <span className="text-ink block">Shipped Live.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <DraftFrame label="Manifesto" size="19 repos · 19 demos">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-amber-500 p-8 sm:p-10 text-[#070908] shadow-glow">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] opacity-75 mb-4">
                  Note #01
                </p>
                <p className="font-condensed text-3xl sm:text-4xl font-extrabold italic uppercase leading-[0.98] tracking-tight">
                  If it isn&apos;t built, tested, and pushed to GitHub, it&apos;s just an idea.
                </p>
                <p className="mt-5 font-mono text-xs uppercase tracking-wider opacity-80">
                  19 Repositories · 19 Live Mini-Labs · 2026
                </p>
              </div>
            </DraftFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
