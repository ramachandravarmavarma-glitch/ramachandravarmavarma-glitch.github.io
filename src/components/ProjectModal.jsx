import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  FlaskConical,
  FolderOpen,
  Github,
  Layers,
  Play,
  X,
} from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';
import { DEMO_MAP } from './demos/DemoRegistry';
import { codeSnippets } from '../data/codeSnippets';

/**
 * Accessible detail modal displaying prominent Live Demo & Source Code buttons
 * immediately upon clicking any project, with 3 animated tabs:
 *   1. Overview & Screenshots
 *   2. Live Demo (interactive browser mini-lab)
 *   3. Source Code (verified code excerpt + copy + full GitHub repo link)
 */
export function ProjectModal({ project, initialTab = 'overview', onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [tab, setTab] = useState(initialTab);
  const [copiedCode, setCopiedCode] = useState(false);

  const demoEntry = project ? DEMO_MAP[project.id] : null;
  const DemoComponent = demoEntry?.Component;
  const snippet = project ? codeSnippets[project.id] : null;

  useEffect(() => {
    setSlideIndex(0);
    setCopiedCode(false);
    if (initialTab === 'demo' && demoEntry) setTab('demo');
    else if (initialTab === 'code' && snippet) setTab('code');
    else setTab('overview');
  }, [project?.id, initialTab, demoEntry, snippet]);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown, true);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [project, onClose]);

  const gallery = project?.gallery?.length ? project.gallery : null;
  const activeSlide = gallery ? gallery[slideIndex % gallery.length] : null;

  const handleCopySnippet = async () => {
    if (!snippet?.code) return;
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Ignore blocked clipboard silently
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Layers },
    ...(demoEntry ? [{ id: 'demo', label: 'Live Demo', icon: FlaskConical }] : []),
    ...(snippet ? [{ id: 'code', label: 'Source Code', icon: Code2 }] : []),
  ];

  if (!project) return null;

  return (
        <div
          key="project-modal-backdrop"
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#030504]/85 p-3 sm:p-5 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-line bg-surface-elevated"
          >
            {/* Always-visible top bar with prominent Title, Demo & Source Code buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-[#0a0f0d] px-5 sm:px-7 py-4">
              <div className="min-w-0 pr-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                  {project.originLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-ink truncate"
                >
                  {project.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {demoEntry ? (
                  <button
                    type="button"
                    onClick={() => setTab('demo')}
                    className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Live Demo
                  </button>
                ) : null}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold hover:border-emerald-400/60"
                  >
                    <Github className="h-3.5 w-3.5 text-emerald-400" />
                    Source Code
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:border-amber-400/60 hover:text-amber-300 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Animated tab switcher */}
            <div className="border-b border-line bg-surface px-5 sm:px-7 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl border border-line bg-surface-elevated p-1 gap-1" role="tablist">
                {tabs.map((t) => {
                  const Icon = t.icon;
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setTab(t.id)}
                      className={`relative isolate inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        active ? 'text-white' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="modal-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 z-0 rounded-lg bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600"
                        />
                      ) : null}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {project.localFolder ? (
                <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-[10.5px] text-subtle">
                  <FolderOpen className="h-3 w-3" />
                  {project.localFolder}
                </span>
              ) : null}
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto p-5 sm:p-7">
              <AnimatePresence mode="wait">
                {tab === 'demo' && DemoComponent ? (
                  <motion.div
                    key="demo-pane"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                          {demoEntry.label}
                        </p>
                        <p className="text-xs text-muted mt-0.5">{demoEntry.description}</p>
                      </div>
                      {snippet ? (
                        <button
                          type="button"
                          onClick={() => setTab('code')}
                          className="font-mono text-[11px] text-amber-400 hover:underline inline-flex items-center gap-1"
                        >
                          <Code2 className="h-3 w-3" />
                          Inspect Source Excerpt
                        </button>
                      ) : null}
                    </div>
                    <DemoComponent />
                  </motion.div>
                ) : tab === 'code' && snippet ? (
                  <motion.div
                    key="code-pane"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                          {snippet.file}
                        </span>
                        <span className="font-mono text-[10.5px] uppercase text-subtle">
                          {snippet.language} · first 38 lines
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopySnippet}
                          className="btn-ghost inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px]"
                        >
                          {copiedCode ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          {copiedCode ? 'Copied' : 'Copy'}
                        </button>
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold"
                          >
                            <ExternalLink className="h-3 w-3" />
                            Full Repo on GitHub
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-line bg-[#060908] p-4">
                      <pre className="font-mono text-[11.5px] leading-relaxed text-[#e6e4de]">
                        <code>{snippet.code}</code>
                      </pre>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="overview-pane"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    {/* Gallery or cover visual */}
                    <div className="overflow-hidden rounded-2xl border border-line bg-[#060a09]">
                      {gallery && activeSlide ? (
                        <div className="relative">
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={activeSlide.src}
                              src={activeSlide.src}
                              alt={`${project.title} — ${activeSlide.caption}`}
                              initial={{ opacity: 0.25, scale: 1.02 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0.25 }}
                              transition={{ duration: 0.25 }}
                              className="h-60 sm:h-72 w-full object-cover object-top"
                            />
                          </AnimatePresence>
                          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-3 pt-10">
                            <span className="text-xs text-stone-200">{activeSlide.caption}</span>
                            {gallery.length > 1 ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setSlideIndex((prev) => (prev - 1 + gallery.length) % gallery.length)}
                                  aria-label="Previous screenshot"
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                                >
                                  <ChevronLeft className="h-4 w-4" />
                                </button>
                                <span className="font-mono text-[11px] text-stone-200 px-1">
                                  {slideIndex + 1}/{gallery.length}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setSlideIndex((prev) => (prev + 1) % gallery.length)}
                                  aria-label="Next screenshot"
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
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
                    </div>

                    <div>
                      <p className="text-sm font-medium text-amber-400">{project.subtitle}</p>
                      <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {project.highlights?.length ? (
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-wider text-subtle mb-3">
                          Key Highlights
                        </h4>
                        <ul className="grid gap-2.5 sm:grid-cols-2">
                          {project.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div>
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
  );
}
