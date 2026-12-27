import {
  Bot,
  Camera,
  Code2,
  FileText,
  Gamepad2,
  GitBranch,
  Layers,
  LayoutGrid,
  LineChart,
  Radio,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Terminal,
  Activity,
} from 'lucide-react';

const MOTIF_ICON = {
  chat: Bot,
  vision: Camera,
  algo: GitBranch,
  signal: Radio,
  terminal: Terminal,
  portal: LayoutGrid,
  face: ScanFace,
  chart: LineChart,
  pulse: Activity,
  shield: ShieldCheck,
  blog: FileText,
  grid: Layers,
  lattice: Sparkles,
  game: Gamepad2,
};

/**
 * Renders either a verified project screenshot or a crisp bespoke futuristic
 * visual cover matching the project's domain — never using fabricated metrics.
 */
export function ProjectVisual({ project, heightClass = 'h-48', showCaptionBadge = true }) {
  if (project.image) {
    const isReal = Boolean(project.imageIsRealScreenshot);
    const badgeLabel = isReal
      ? 'Real Screenshot'
      : project.sourceStatus === 'planned'
        ? 'Concept Art'
        : 'Showcase Art';

    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-[#060b18]`}>
        <img
          src={project.image}
          alt={isReal ? `${project.title} application screenshot` : `${project.title} visual illustration`}
          loading="lazy"
          className={`h-full w-full object-cover ${isReal ? 'object-top' : 'object-center'} transition-transform duration-700 ease-out group-hover:scale-110`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090607]/85 via-[#090607]/15 to-transparent" />
        {/* Subtle shimmer sweep on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
        />
        {showCaptionBadge ? (
          <span
            className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider backdrop-blur-md ${
              isReal
                ? 'border-emerald-400/40 bg-[#090607]/80 text-emerald-200'
                : 'border-rose-400/35 bg-[#090607]/80 text-rose-200'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${isReal ? 'bg-emerald-400' : 'bg-orange-400'}`} />
            {badgeLabel}
          </span>
        ) : null}
      </div>
    );
  }

  const theme = project.visualTheme || {
    from: '#f43f5e',
    via: '#e11d48',
    to: '#f97316',
    motif: 'grid',
    tag: 'PROJECT',
  };
  const Icon = MOTIF_ICON[theme.motif] || Code2;

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden`}
      style={{
        background: `radial-gradient(circle at 18% 18%, ${theme.from}40, transparent 52%), radial-gradient(circle at 86% 84%, ${theme.to}42, transparent 55%), linear-gradient(135deg, #060b1a 0%, #0b142c 55%, #111033 100%)`,
      }}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Glowing geometric orbit rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 220"
        className="absolute inset-0 h-full w-full opacity-55 transition-transform duration-700 group-hover:scale-105"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`grad-${project.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={theme.from} stopOpacity="0.85" />
            <stop offset="50%" stopColor={theme.via} stopOpacity="0.55" />
            <stop offset="100%" stopColor={theme.to} stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <circle cx="315" cy="65" r="76" stroke={`url(#grad-${project.id})`} strokeWidth="1" fill="none" strokeDasharray="4 6" />
        <circle cx="315" cy="65" r="46" stroke={`url(#grad-${project.id})`} strokeWidth="1.2" fill="none" opacity="0.7" />
        <circle cx="65" cy="185" r="68" stroke={`url(#grad-${project.id})`} strokeWidth="1" fill="none" opacity="0.45" />
        <path
          d="M0 155 Q110 110 210 140 T400 95"
          fill="none"
          stroke={`url(#grad-${project.id})`}
          strokeWidth="1.4"
          opacity="0.5"
        />
      </svg>

      {/* Top mini window bar */}
      <div className="relative flex items-center justify-between px-4 pt-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
          <span className="h-2 w-2 rounded-full bg-orange-400/70" />
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
        </div>
        <span className="rounded-full border border-white/15 bg-black/35 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-rose-200 backdrop-blur-md">
          {theme.tag}
        </span>
      </div>

      {/* Centered glass icon crest */}
      <div className="relative flex h-[calc(100%-36px)] flex-col items-center justify-center gap-2.5 px-4 pb-2">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
          style={{ boxShadow: `0 12px 32px -12px ${theme.from}99` }}
        >
          <Icon className="h-7 w-7" />
        </div>
        <span className="font-mono text-[11px] tracking-wide text-slate-200/90 text-center line-clamp-1">
          {project.title}
        </span>
      </div>

      {showCaptionBadge ? (
        <span className="absolute bottom-2.5 left-3 rounded-full border border-white/15 bg-[#090607]/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300 backdrop-blur-md">
          {project.sourceStatus === 'planned' ? 'Preview Placeholder' : 'Stylized Cover'}
        </span>
      ) : null}
    </div>
  );
}
