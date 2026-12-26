import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, FolderOpen, Github, Info, X } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';

/**
 * Accessible detail modal for inspecting a project's highlights, screenshots, and links.
 */
export function ProjectModal({ project, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const gallery = project?.gallery?.length ? project.gallery : null;
  const activeSlide = gallery ? gallery[slideIndex % gallery.length] : null;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#02050d]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-line bg-surface-elevated"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#050811]/85 text-white shadow-lg hover:bg-[#050811] transition-colors backdrop-blur-md"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-y-auto">
              {/* Screenshot gallery or styled project visual */}
              {gallery && activeSlide ? (
                <div className="relative bg-[#050811]">
                  <img
                    src={activeSlide.src}
                    alt={`${project.title} — ${activeSlide.caption}`}
                    className="h-64 sm:h-80 w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pb-3 pt-10">
                    <span className="text-xs text-slate-200">{activeSlide.caption}</span>
                    {gallery.length > 1 ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSlideIndex((prev) => (prev - 1 + gallery.length) % gallery.length)}
                          aria-label="Previous screenshot"
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="font-mono text-[11px] text-slate-200 px-1">
                          {slideIndex + 1}/{gallery.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSlideIndex((prev) => (prev + 1) % gallery.length)}
                          aria-label="Next screenshot"
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : (
                <ProjectVisual project={project} heightClass="h-56 sm:h-64" />
              )}

              {/* Content */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="rounded-full border border-accent-blue/35 bg-accent-blue/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-accent-blue">
                    {project.originLabel}
                  </span>
                  {project.localFolder ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted">
                      <FolderOpen className="h-3 w-3" />
                      {project.localFolder}
                    </span>
                  ) : null}
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent-purple">{project.subtitle}</p>

                <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                  {project.description}
                </p>

                {/* Verified Highlights */}
                {project.highlights?.length ? (
                  <div className="mt-6">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-subtle mb-3">
                      Key Highlights
                    </h4>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {/* Tech Stack */}
                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-subtle mb-2.5">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-line bg-surface px-3 py-1 font-mono text-xs text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Honest placeholder notice if links are missing */}
                {!project.githubUrl || !project.liveDemoUrl ? (
                  <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-dashed border-line bg-surface p-3.5 text-xs text-muted">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" />
                    <p>
                      Update <code className="font-mono text-ink">githubUrl</code> and{' '}
                      <code className="font-mono text-ink">liveDemoUrl</code> for{' '}
                      <strong className="text-ink">{project.title}</strong> inside{' '}
                      <code className="font-mono text-ink">src/data/projects.js</code> once published.
                    </p>
                  </div>
                ) : null}

                {/* Action buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                    >
                      <Github className="h-4 w-4" />
                      View GitHub Repository
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-line px-5 py-2.5 text-sm font-medium text-subtle">
                      <Github className="h-4 w-4" />
                      GitHub Link Placeholder
                    </span>
                  )}

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open Live Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-line px-5 py-2.5 text-sm font-medium text-subtle">
                      <ExternalLink className="h-4 w-4" />
                      Live Demo Not Deployed Yet
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
