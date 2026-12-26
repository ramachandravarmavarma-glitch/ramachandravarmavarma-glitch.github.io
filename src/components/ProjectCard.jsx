import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderCode, Github, Clock } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';

/**
 * Glassmorphic project card with real/placeholder link clarity and detail trigger.
 */
export function ProjectCard({ project, onOpen, index = 0 }) {
  const isPlanned = project.sourceStatus === 'planned';
  const visibleTech = project.tech.slice(0, 4);
  const extraCount = project.tech.length - visibleTech.length;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.24), ease: [0.22, 1, 0.36, 1] }}
      className="group glass-card relative flex flex-col overflow-hidden rounded-2xl hover:-translate-y-1.5"
    >
      {/* Visual header clickable to open details */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
        aria-label={`View details for ${project.title}`}
      >
        <ProjectVisual project={project} heightClass="h-44" />
        <span className="absolute right-3 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 backdrop-blur-md">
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
          {project.featured ? (
            <span className="rounded-full border border-accent-purple/35 bg-accent-purple/10 px-2 py-0.5 font-mono text-[10px] font-medium text-accent-purple">
              Featured
            </span>
          ) : null}
        </div>

        <h3 className="font-display text-xl font-bold text-ink tracking-tight leading-snug">
          <button
            type="button"
            onClick={() => onOpen(project)}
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink hover:border-accent-blue/60 hover:text-accent-blue transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpen(project)}
                title="GitHub URL placeholder — click for details"
                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-line px-3 py-1.5 text-xs font-medium text-subtle hover:border-accent-blue/50 hover:text-ink transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                Add Repo
              </button>
            )}

            {project.liveDemoUrl ? (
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
                onClick={() => onOpen(project)}
                title="Live demo not deployed yet — click to view details"
                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-line px-3 py-1.5 text-xs font-medium text-subtle hover:border-accent-purple/50 hover:text-ink transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Demo Soon
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={`Open ${project.title} details`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-line text-muted hover:border-accent-blue/60 hover:text-accent-blue transition-colors"
          >
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
