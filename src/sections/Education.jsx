import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationList } from '../data/education';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

/**
 * Education timeline section displaying Sandip University degree details.
 */
export function Education() {
  return (
    <section id="education" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Academic"
          highlight="foundation"
          description="Building strong theoretical and applied foundations in Computer Science and Artificial Intelligence."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical glowing timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 sm:left-3.5 top-2 w-[2px] bg-gradient-to-b from-emerald-400 via-teal-500 to-amber-500 opacity-55"
          />

          <div className="space-y-8">
            {educationList.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.08}>
                <div className="relative glass-card rounded-3xl p-6 sm:p-8">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[35px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent-blue bg-canvas shadow-glow"
                  >
                    <span className="h-2 w-2 rounded-full bg-accent-purple" />
                  </span>

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-blue/35 bg-accent-blue/10 px-3 py-1 font-mono text-[11px] font-medium text-accent-blue">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {edu.status}
                      </span>
                      <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-ink">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-base font-medium text-gradient">
                        {edu.specialization}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-accent-cyan" />
                          {edu.institution}, {edu.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-4 w-4 text-accent-purple" />
                          {edu.period}
                        </span>
                      </div>
                    </div>

                    {/* CGPA highlight card */}
                    <div className="shrink-0 rounded-2xl border border-accent-emerald/35 bg-gradient-to-br from-emerald-500/15 to-amber-500/15 px-6 py-4 text-center">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-accent-blue">
                        {edu.scoreLabel}
                      </p>
                      <p className="font-display text-4xl font-bold text-ink leading-tight mt-0.5">
                        {edu.scoreValue}
                      </p>
                      <p className="font-mono text-[10px] text-subtle">out of 10.0</p>
                    </div>
                  </div>

                  {/* Coursework */}
                  {edu.coursework?.length ? (
                    <div className="mt-6 pt-6 border-t border-line">
                      <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-subtle mb-3">
                        <BookOpen className="h-3.5 w-3.5 text-accent-blue" />
                        Relevant Coursework &amp; Labs
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded-xl border border-line bg-surface-elevated px-3 py-1.5 text-xs text-ink/90"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
