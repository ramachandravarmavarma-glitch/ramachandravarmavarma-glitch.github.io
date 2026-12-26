import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FlaskConical,
  FolderOpen,
  Github,
  Info,
  Layers,
  X,
} from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';
import { DEMO_MAP } from './demos/DemoRegistry';

/**
 * Accessible detail modal with smooth tab switching between Overview/Screenshots
 * and the project's live interactive browser demo (when available).
 */
export function ProjectModal({ project, initialTab = 'overview', onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [tab, setTab] = useState(initialTab);

  const demoEntry = project ? DEMO_MAP[project.id] : null;
  const DemoComponent = demoEntry?.Component;

  useEffect(() => {
    setSlideIndex(0);
    setTab(initialTab === 'demo' && demoEntry ? 'demo' : 'overview');
  }, [project?.id, initialTab, demoEntry]);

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
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#02050d]/82 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
              {/* Screenshot gallery or showcase visual (hidden only on compact demo tab header) */}
              {tab === 'overview' ? (
                gallery && activeSlide ? (
                  <div className="relative bg-[#050811]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeSlide.src}
                        src={activeSlide.src}
                        alt={`${project.title} — ${activeSlide.caption}`}
                        initial={{ opacity: 0.25, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.25 }}
                        transition={{ duration: 0.25 }}
                        className="h-64 sm:h-80 w-full object-cover object-top"
                      />
                    </AnimatePresence>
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
                )
              ) : (
                <div className="bg-gradient-to-r from-sky-500/15 via-indigo-500/10 to-purple-600/15 px-6 sm:px-8 pt-6 pb-4 border-b border-line">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent-cyan">
                    <FlaskConical className="h-3.5 w-3.5" />
                    Interactive Browser Demo
                  </span>
                  <h3 id="project-modal-title" className="mt-1 font-display text-2xl font-bold text-ink pr-10">
                    {project.title} — {demoEntry?.label}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{demoEntry?.description}</p>
                </div>
              )}

              {/* Content body */}
              <div className="p-6 sm:p-8">
                {/* Modal view switcher when a live demo exists */}
                {demoEntry ? (
                  <div className="mb-6 inline-flex rounded-xl border border-line bg-surface p-1 gap-1" role="tablist">
                    {[
                      { id: 'overview', label: 'Overview & Tech', icon: Layers },
                      { id: 'demo', label: 'Interactive Demo', icon: FlaskConical },
                    ].map((t) => {
                      const Icon = t.icon;
                      const active = tab === t.id;
                      return (
                        <button
                          key={t.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setTab(t.id)}
                          className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            active ? 'text-white' : 'text-muted hover:text-ink'
                          }`}
                        >
                          {active ? (
                            <motion.span
                              layoutId="modal-tab-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-emerald-600 to-amber-600"
                            />
                          ) : null}
                          <Icon className="h-3.5 w-3.5" />
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                <AnimatePresence mode="wait">
                  {tab === 'demo' && DemoComponent ? (
                    <motion.div
                      key="demo-pane"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                    >
                      <DemoComponent />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="overview-pane"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                    >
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

                      {!project.githubUrl && !demoEntry ? (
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

                        {demoEntry ? (
                          <button
                            type="button"
                            onClick={() => setTab('demo')}
                            className="btn-ghost inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                          >
                            <FlaskConical className="h-4 w-4 text-accent-cyan" />
                            Launch Interactive Demo
                          </button>
                        ) : project.liveDemoUrl ? (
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
                            No Live Demo Yet
                          </span>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
