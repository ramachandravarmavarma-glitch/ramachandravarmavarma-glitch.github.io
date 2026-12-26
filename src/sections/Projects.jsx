import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FolderGit2, Play, Search, Sparkles, X } from 'lucide-react';
import { projectCategories, projects } from '../data/projects';
import { DEMO_PROJECT_IDS } from '../components/demos/DemoRegistry';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';

/**
 * Filterable, searchable showcase containing all Desktop-discovered projects
 * plus clearly marked placeholder entries from the user's project brief.
 */
export function Projects({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const localCount = projects.filter((p) => p.sourceStatus === 'desktop').length;
  const repoCount = projects.filter((p) => Boolean(p.githubUrl)).length;
  const pendingCount = projects.filter((p) => p.sourceStatus === 'planned').length;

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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeading
            index="03"
            eyebrow="Projects"
            title="Real builds from my"
            highlight="Desktop & GitHub"
            description="Every local project found in your Desktop and OneDrive archives is cataloged below, alongside 3 listed projects whose source files are pending."
          />

          <div className="flex flex-wrap gap-2 lg:mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-ink">
              <FolderGit2 className="h-3.5 w-3.5 text-accent-blue" />
              {localCount} Local Found
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-ink">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {repoCount} Verified Repos
            </span>
            <a
              href="#demos"
              className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/40 bg-accent-cyan/10 px-3.5 py-1.5 font-mono text-xs text-accent-cyan hover:bg-accent-cyan/20 transition-colors"
            >
              <Play className="h-3 w-3" />
              {DEMO_PROJECT_IDS.length} Live Demos
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-amber-400">
              {pendingCount} Source Pending
            </span>
          </div>
        </div>

        {/* Search + Featured toggle toolbar */}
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
                className="w-full rounded-xl border border-line bg-surface-elevated pl-10 pr-10 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-accent-blue focus:outline-none transition-colors"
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
                  ? 'border-accent-purple/60 bg-accent-purple/20 text-ink shadow-glow-purple'
                  : 'border-line bg-surface-elevated text-muted hover:border-accent-blue/50 hover:text-ink'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-accent-purple" />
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
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-line bg-surface-elevated text-muted hover:border-accent-blue/45 hover:text-ink'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                    />
                  ) : null}
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] ${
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

        {/* Results status */}
        <div className="mb-5 flex items-center justify-between text-xs text-subtle">
          <p className="font-mono">
            Showing <span className="text-ink font-semibold">{filteredProjects.length}</span> of{' '}
            {projects.length} projects
          </p>
          {(selectedCategory !== 'All' || searchQuery || featuredOnly) ? (
            <button
              type="button"
              onClick={clearFilters}
              className="font-mono text-accent-blue hover:underline"
            >
              Reset filters
            </button>
          ) : null}
        </div>

        {/* Project Grid with smooth animated layout transitions */}
        {filteredProjects.length > 0 ? (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={onSelectProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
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
