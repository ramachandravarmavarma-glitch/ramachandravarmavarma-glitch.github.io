import {
  Brain,
  Camera,
  Code2,
  Cpu,
  Gamepad2,
  Laptop,
  Trophy,
} from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollWordReveal } from '../components/ScrollWordReveal';
import { DraftFrame } from '../components/DraftFrame';

const INTEREST_ICONS = {
  'Artificial Intelligence': Brain,
  'Machine Learning': Cpu,
  'Software Development': Laptop,
  Coding: Code2,
  Photography: Camera,
  Gaming: Gamepad2,
  Sports: Trophy,
};

/**
 * About section highlighting education, honest learning stage, goals, and interests.
 */
export function About() {
  return (
    <section id="about" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Student builder focused on"
          highlight="AI, Python & real software"
          description="Grounded in core computer science coursework and driven by hands-on experimentation."
        />

        {/* Scroll-scrubbed word-by-word editorial highlight statement */}
        <DraftFrame label="Philosophy" size="Scroll Reveal" className="mb-10">
          <div className="glass-card rounded-3xl p-6 sm:p-10">
            <ScrollWordReveal
              text="I learn by building complete software — turning coursework in Python, Flask, SQL, and machine learning into 19 tested repositories and interactive browser demos you can explore live today."
              highlightWords={['Python', 'Flask', 'SQL', '19', 'interactive', 'live']}
              className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-[1.3] tracking-tight text-ink"
            />
          </div>
        </DraftFrame>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Narrative */}
          <Reveal className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base text-muted leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-line grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                    Degree
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-ink">
                    {profile.degree} CSE (AI &amp; ML)
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                    Current Level
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-ink">
                    {profile.skillLevelSummary}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                    University
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-ink">
                    {profile.college}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Interests */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-ink mb-1">
                Interests &amp; Curiosities
              </h3>
              <p className="text-xs text-subtle mb-5">
                What keeps me learning inside and outside the classroom
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {profile.interests.map((interest) => {
                  const Icon = INTEREST_ICONS[interest.name] || Code2;
                  return (
                    <div
                      key={interest.name}
                      className="flex items-start gap-3 rounded-2xl border border-line bg-surface-elevated p-3.5 hover:border-accent-blue/45 transition-colors"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/15 to-amber-500/20 text-accent-emerald border border-accent-emerald/25">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink truncate">
                          {interest.name}
                        </p>
                        <p className="text-[11.5px] text-subtle leading-snug">
                          {interest.note}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
