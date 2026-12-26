import { useEffect, useState } from 'react';
import { Download, Eye, FileText, Info, Printer } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

/**
 * Resume download section that safely checks whether a real PDF exists at
 * /resume/Rama_Chandra_Varma_Resume.pdf (verifying Content-Type so Vite's SPA
 * fallback HTML is never mistakenly served as a PDF).
 */
export function Resume({ triggerFeedback }) {
  const [pdfAvailable, setPdfAvailable] = useState(null);
  const [showHelper, setShowHelper] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(profile.resume.fileUrl, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const type = res.headers.get('content-type') || '';
        setPdfAvailable(res.ok && type.toLowerCase().includes('pdf'));
      })
      .catch(() => {
        if (active) setPdfAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (triggerFeedback > 0 && pdfAvailable === false) {
      setShowHelper(true);
    }
  }, [triggerFeedback, pdfAvailable]);

  const handleDownload = () => {
    if (pdfAvailable) {
      const link = document.createElement('a');
      link.href = profile.resume.fileUrl;
      link.download = profile.resume.fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
    setShowHelper(true);
  };

  return (
    <section id="resume" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Resume"
          title="Download my"
          highlight="curriculum vitae"
          description="Drop your updated PDF resume into public/resume/ and this section serves it immediately."
        />

        <Reveal>
          <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-600/20 blur-[90px]"
            />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated px-3.5 py-1 font-mono text-xs text-accent-cyan">
                  <FileText className="h-3.5 w-3.5" />
                  <span>
                    {pdfAvailable
                      ? 'PDF Resume Ready'
                      : 'Ready for Your PDF File'}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  {profile.fullName} — Resume
                </h3>
                <p className="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
                  Includes my {profile.degree} CSE (AI &amp; ML) education at {profile.college} (CGPA{' '}
                  {profile.cgpa}, Class of {profile.graduationYear}), Python/ML skills, and hands-on
                  projects.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume (PDF)
                  </button>

                  {pdfAvailable ? (
                    <a
                      href={profile.resume.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                    >
                      <Eye className="h-4 w-4 text-accent-blue" />
                      Preview PDF
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="btn-ghost inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                    >
                      <Printer className="h-4 w-4 text-accent-blue" />
                      Print Web Summary
                    </button>
                  )}
                </div>

                {(showHelper || pdfAvailable === false) ? (
                  <div className="mt-4 flex items-start gap-3 rounded-2xl border border-dashed border-accent-blue/40 bg-surface-elevated p-4 text-xs text-muted">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" />
                    <div className="space-y-1">
                      <p className="font-semibold text-ink">
                        How to activate the PDF download
                      </p>
                      <p>
                        Save your resume PDF at{' '}
                        <code className="font-mono text-accent-blue">
                          public/resume/{profile.resume.fileName}
                        </code>{' '}
                        and rebuild/refresh. Until then, clicking Download keeps this guide visible
                        instead of returning a broken 404 file.
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Clean mini resume card preview */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-line bg-surface-elevated p-5 shadow-glass">
                  <div className="flex items-center justify-between border-b border-line pb-3 mb-4">
                    <div>
                      <p className="font-display text-sm font-bold text-ink">
                        {profile.fullName}
                      </p>
                      <p className="font-mono text-[10.5px] text-subtle">
                        {profile.resume.fileName}
                      </p>
                    </div>
                    <span className="rounded-lg bg-accent-blue/15 px-2 py-1 font-mono text-[10px] font-semibold text-accent-blue">
                      PDF
                    </span>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-subtle">Program</span>
                      <span className="font-medium text-ink text-right">B.Tech CSE (AI &amp; ML)</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-subtle">Institution</span>
                      <span className="font-medium text-ink text-right">{profile.college}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-subtle">CGPA / Graduation</span>
                      <span className="font-medium text-ink text-right">{profile.cgpa} · {profile.graduationYear}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-subtle">Core Stack</span>
                      <span className="font-medium text-ink text-right">Python, Flask, ML, SQL, JS</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-subtle">GitHub</span>
                      <span className="font-mono text-[11px] text-accent-blue text-right truncate">
                        @{profile.contact.githubHandle}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
