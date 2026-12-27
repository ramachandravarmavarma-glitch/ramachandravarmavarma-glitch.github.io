import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Play, Search, Sparkles, Wand2, X } from 'lucide-react';
import { projectCategories, projects } from '../data/projects';
import { DEMO_PROJECT_IDS } from '../components/demos/DemoRegistry';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { CATEGORY_FX_META, CategoryFXStage } from '../components/CategoryFX';

/**
 * Filterable, searchable showcase featuring unique per-category visual atmosphere
 * and card motion effects across all 16 GitHub-linked builds + 3 planned entries.
 */
export function Projects({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const localCount = projects.filter((p) => p.sourceStatus === 'desktop').length;
  const repoCount = projects.filter((p) => Boolean(p.githubUrl)).length;
  const pendingCount = projects.filter((p) => p.sourceStatus === 'planned').length;
  const fxMeta = CATEGORY_FX_META[selectedCategory] || CATEGORY_FX_META.All;

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    projectCategories.forEach((cat) => {
      if (cat === 'All') return;
      counts[cat] = projects.filter((p) => p.categories?.includes(cat)).length;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (featuredOnly && !project.featured) return false;
      if (selectedCategory !== 'All' && !project.categories?.includes(selectedCategory)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        project.title,
        project.subtitle,
        project.description,
        project.originLabel,
        project.localFolder || '',
        ...(project.tech || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery, featuredOnly]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setFeaturedOnly(false);
  };

  return (
    <section id="projects" className="relative overflow-x-clip py-20 sm:py-28">
      {/* Dynamic full-section visual FX layer that transforms per category */}
      <CategoryFXStage category={selectedCategory} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeading
            index="03"
            eyebrow="Projects"
            title="All 19 projects"
            highlight="built & on GitHub"
            description="Click any project to open Overview, Live Demo, and verified Source Code — or click a category tab to trigger a unique visual effect."
          />

          <div className="flex flex-wrap gap-2 lg:mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-ink">
              <FolderGit2 className="h-3.5 w-3.5 text-emerald-400" />
              {localCount} Built &amp; Verified
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {repoCount} GitHub Repos
            </span>
            <a
              href="#demos"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/10 px-3.5 py-1.5 font-mono text-xs text-amber-300 hover:bg-amber-500/20 transition-colors"
            >
              <Play className="h-3 w-3" />
              {DEMO_PROJECT_IDS.length} Live Demos
            </a>
            {pendingCount > 0 ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-amber-400">
                {pendingCount} Source Pending
              </span>
            ) : null}
          </div>
        </div>

        {/* Search + Featured toggle + Category FX indicator */}
        <div className="glass-card rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project name, Flask, Scikit-learn, YOLOv8, SQL..."
                aria-label="Search projects"
                className="w-full rounded-xl border border-line bg-surface-elevated pl-10 pr-10 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-accent-emerald focus:outline-none transition-colors"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-subtle hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => setFeaturedOnly((prev) => !prev)}
              aria-pressed={featuredOnly}
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all ${
                featuredOnly
                  ? 'border-amber-400/60 bg-amber-500/20 text-ink shadow-glow-purple'
                  : 'border-line bg-surface-elevated text-muted hover:border-emerald-400/50 hover:text-ink'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              {featuredOnly ? 'Showing Featured' : 'Featured Only'}
            </button>
          </div>

          {/* Category pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative isolate inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-line bg-surface-elevated text-muted hover:border-emerald-400/45 hover:text-ink'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={`relative z-10 font-mono text-[10px] ${
                      active ? 'text-white/85' : 'text-subtle'
                    }`}
                  >
                    {categoryCounts[category] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results status + active FX pill */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-subtle">
          <p className="font-mono">
            Showing <span className="text-ink font-semibold">{filteredProjects.length}</span> of{' '}
            {projects.length} projects
          </p>
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] ${fxMeta.accent}`}>
              <Wand2 className="h-3 w-3" />
              FX: {fxMeta.label}
            </span>
            {(selectedCategory !== 'All' || searchQuery || featuredOnly) ? (
              <button
                type="button"
                onClick={clearFilters}
                className="font-mono text-accent-emerald hover:underline"
              >
                Reset filters
              </button>
            ) : null}
          </div>
        </div>

        {/* Project Grid keyed by selectedCategory so bespoke entrance motion replays smoothly */}
        {filteredProjects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={`${selectedCategory}-${project.id}`}
                project={project}
                index={index}
                activeCategory={selectedCategory}
                onOpen={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-12 text-center">
            <p className="font-display text-lg font-bold text-ink">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-muted">
              Try a different keyword or clear the active category filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn-primary mt-5 inline-flex items-center rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
