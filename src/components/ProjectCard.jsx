import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, ExternalLink, FolderCode, Github, Play } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';
import { TiltCard } from './TiltCard';
import { DEMO_MAP } from './demos/DemoRegistry';
import { getCategoryCardVariant } from './CategoryFX';

/**
 * Glassmorphic 3D-tilt project card with per-category entrance transitions,
 * real/placeholder link clarity, and live interactive demo launcher.
 */
export function ProjectCard({ project, onOpen, index = 0, activeCategory = 'All' }) {
  const isPlanned = project.sourceStatus === 'planned';
  const hasDemo = Boolean(DEMO_MAP[project.id]);
  const visibleTech = project.tech.slice(0, 4);
  const extraCount = project.tech.length - visibleTech.length;
  const fx = getCategoryCardVariant(activeCategory);

  return (
    <motion.div
      initial={fx.initial}
      animate={fx.animate}
      transition={{ ...fx.transition, delay: Math.min(index * 0.035, 0.22) }}
      className="h-full"
    >
      <TiltCard maxTilt={4.5} className="h-full rounded-2xl">
        <article className="group glass-card relative flex h-full flex-col overflow-hidden rounded-2xl hover:shadow-glow">
          {/* Visual header clickable to open details */}
          <button
            type="button"
            onClick={() => onOpen(project, 'overview')}
            className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
            aria-label={`View details for ${project.title}`}
          >
            <ProjectVisual project={project} heightClass="h-44" />
            <span className="absolute right-3 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 transition-all duration-200 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 backdrop-blur-md">
              Details <ArrowUpRight className="h-3 w-3" />
            </span>
          </button>

          {/* Card body */}
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-accent-blue">
                {isPlanned ? (
                  <Clock className="h-3 w-3 text-amber-400" />
                ) : (
                  <FolderCode className="h-3 w-3 text-accent-cyan" />
                )}
                <span className={isPlanned ? 'text-amber-400' : ''}>
                  {isPlanned ? 'Source Pending' : project.category}
                </span>
              </span>
              <div className="flex items-center gap-1.5">
                {hasDemo ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9.5px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Demo
                  </span>
                ) : null}
                {project.featured ? (
                  <span className="rounded-full border border-accent-purple/35 bg-accent-purple/10 px-2 py-0.5 font-mono text-[10px] font-medium text-accent-purple">
                    Featured
                  </span>
                ) : null}
              </div>
            </div>

            <h3 className="font-display text-xl font-bold text-ink tracking-tight leading-snug">
              <button
                type="button"
                onClick={() => onOpen(project, 'overview')}
                className="text-left hover:text-accent-blue transition-colors"
              >
                {project.title}
              </button>
            </h3>
            <p className="mt-0.5 text-xs font-medium text-subtle">{project.subtitle}</p>

            <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-3 flex-1">
              {project.description}
            </p>

            {/* Tech stack chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {visibleTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-ink/90"
                >
                  {tech}
                </span>
              ))}
              {extraCount > 0 ? (
                <span className="rounded-lg border border-line px-2 py-1 font-mono text-[11px] text-subtle">
                  +{extraCount}
                </span>
              ) : null}
            </div>

            {/* Actions */}
            <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink hover:border-emerald-400/60 hover:text-emerald-400 transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpen(project, 'overview')}
                    title="GitHub URL placeholder — click for details"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-line px-3 py-1.5 text-xs font-medium text-subtle hover:border-accent-blue/50 hover:text-ink transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Add Repo
                  </button>
                )}

                {hasDemo ? (
                  <button
                    type="button"
                    onClick={() => onOpen(project, 'demo')}
                    className="inline-flex items-center gap-1.5 rounded-xl btn-primary px-3 py-1.5 text-xs font-semibold"
                  >
                    <Play className="h-3 w-3" />
                    Try Demo
                  </button>
                ) : project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl btn-primary px-3 py-1.5 text-xs font-medium"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpen(project, 'overview')}
                    title="Live demo not deployed yet — click to view details"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-line px-3 py-1.5 text-xs font-medium text-subtle hover:border-accent-purple/50 hover:text-ink transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Details
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOpen(project, 'code')}
                aria-label={`View ${project.title} source code`}
                title="View source code excerpt"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-line text-muted hover:border-amber-400/60 hover:text-amber-300 transition-colors"
              >
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}
