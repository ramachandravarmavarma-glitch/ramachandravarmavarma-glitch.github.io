import { AnimatePresence, motion } from 'framer-motion';

/**
 * Metadata describing the bespoke visual atmosphere & card motion for each category.
 */
export const CATEGORY_FX_META = {
  All: {
    label: 'Ambient Constellation',
    accent: 'text-emerald-400 border-emerald-400/35 bg-emerald-500/10',
    tint: 'from-emerald-500/10 via-transparent to-amber-500/10',
  },
  'AI & ML': {
    label: 'Neural Pulse Matrix',
    accent: 'text-emerald-300 border-emerald-400/45 bg-emerald-500/15',
    tint: 'from-emerald-500/20 via-teal-500/10 to-amber-500/10',
  },
  'Full-Stack': {
    label: 'Blueprint Grid Drift',
    accent: 'text-amber-300 border-amber-400/45 bg-amber-500/15',
    tint: 'from-amber-500/15 via-transparent to-emerald-500/15',
  },
  'Computer Vision': {
    label: 'HUD Optical Scanner',
    accent: 'text-teal-300 border-teal-400/45 bg-teal-500/15',
    tint: 'from-teal-500/18 via-transparent to-emerald-500/12',
  },
  'Data Science': {
    label: 'Telemetry Wave Stream',
    accent: 'text-emerald-300 border-teal-400/45 bg-emerald-500/15',
    tint: 'from-teal-500/18 via-emerald-500/10 to-amber-500/12',
  },
  'Web Apps': {
    label: 'Chromatic Ribbon Flow',
    accent: 'text-amber-300 border-amber-400/45 bg-amber-500/15',
    tint: 'from-amber-500/18 via-emerald-500/10 to-teal-500/15',
  },
  'Academic & DSA': {
    label: 'Algorithm Token Rain',
    accent: 'text-emerald-300 border-emerald-400/45 bg-emerald-500/15',
    tint: 'from-emerald-500/16 via-transparent to-amber-500/12',
  },
  'Source Pending': {
    label: 'Drafting Wireframe Mode',
    accent: 'text-amber-300 border-amber-400/50 bg-amber-500/15',
    tint: 'from-amber-500/18 via-transparent to-orange-500/10',
  },
};

/**
 * Distinct per-category Framer Motion card entrance/exit variants.
 */
export function getCategoryCardVariant(category) {
  switch (category) {
    case 'AI & ML':
      return {
        initial: { opacity: 0, scale: 0.92, y: 14 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.94 },
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
      };
    case 'Full-Stack':
      return {
        initial: { opacity: 0, y: 34 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -18 },
        transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
      };
    case 'Computer Vision':
      return {
        initial: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
        animate: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
        exit: { opacity: 0, clipPath: 'inset(0 0 0 100%)' },
        transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
      };
    case 'Data Science':
      return {
        initial: { opacity: 0, y: 28, scaleY: 0.92 },
        animate: { opacity: 1, y: 0, scaleY: 1 },
        exit: { opacity: 0, y: 12, scaleY: 0.94 },
        transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
      };
    case 'Web Apps':
      return {
        initial: { opacity: 0, rotateY: -14, x: -16 },
        animate: { opacity: 1, rotateY: 0, x: 0 },
        exit: { opacity: 0, rotateY: 12, x: 16 },
        transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
      };
    case 'Academic & DSA':
      return {
        initial: { opacity: 0, y: -20, scale: 0.96 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 16 },
        transition: { type: 'spring', stiffness: 360, damping: 24 },
      };
    case 'Source Pending':
      return {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 0.96, scale: 1 },
        exit: { opacity: 0, scale: 0.94 },
        transition: { duration: 0.32, ease: 'easeOut' },
      };
    default:
      return {
        initial: { opacity: 0, y: 20, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, scale: 0.94 },
        transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
      };
  }
}

const CODE_TOKENS = ['O(log n)', 'O(n²)', '∑', 'λ', 'VS', 'S0', 'G0', '0110', 'BST', 'DFS', '1011', 'Δ'];

/**
 * Full-bleed section atmosphere layer whose visual effect transforms uniquely
 * every time the visitor switches project categories.
 */
export function CategoryFXStage({ category }) {
  const meta = CATEGORY_FX_META[category] || CATEGORY_FX_META.All;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden -z-10"
    >
      {/* Dynamic soft tint wash */}
      <div className={`absolute inset-0 bg-gradient-to-br ${meta.tint} transition-all duration-700`} />

      <AnimatePresence mode="wait">
        {category === 'AI & ML' ? (
          <motion.div
            key="fx-ai"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                initial={{ scale: 0.25, opacity: 0.5 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 4.5, delay: i * 1.4, ease: 'easeOut' }}
                className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/35"
              />
            ))}
            <div className="absolute right-[12%] top-[18%] h-44 w-44 rounded-full bg-emerald-500/20 blur-[90px]" />
            <div className="absolute left-[10%] bottom-[15%] h-44 w-44 rounded-full bg-amber-500/15 blur-[90px]" />
          </motion.div>
        ) : null}

        {category === 'Full-Stack' ? (
          <motion.div
            key="fx-fullstack"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 animate-grid-drift opacity-70"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(245,158,11,0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.1) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        ) : null}

        {category === 'Computer Vision' ? (
          <motion.div
            key="fx-cv"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            {/* Sweeping optical laser scanline */}
            <div className="animate-scanline absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_24px_rgba(45,212,191,0.85)]" />
            {/* Tactical HUD framing corners */}
            <span className="absolute left-6 top-8 h-12 w-12 border-l-2 border-t-2 border-teal-400/50" />
            <span className="absolute right-6 top-8 h-12 w-12 border-r-2 border-t-2 border-teal-400/50" />
            <span className="absolute left-6 bottom-8 h-12 w-12 border-l-2 border-b-2 border-emerald-400/50" />
            <span className="absolute right-6 bottom-8 h-12 w-12 border-r-2 border-b-2 border-emerald-400/50" />
          </motion.div>
        ) : null}

        {category === 'Data Science' ? (
          <motion.div
            key="fx-ds"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 flex items-center"
          >
            <svg viewBox="0 0 1440 240" className="w-full opacity-45" preserveAspectRatio="none">
              <motion.path
                d="M0 140 Q180 60 360 130 T720 110 T1080 140 T1440 80"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
              <motion.path
                d="M0 170 Q220 220 440 150 T900 170 T1440 130"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.8"
                strokeDasharray="8 8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, ease: 'easeInOut' }}
              />
            </svg>
          </motion.div>
        ) : null}

        {category === 'Web Apps' ? (
          <motion.div
            key="fx-web"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            <div className="animate-ribbon-glide absolute -left-20 top-1/4 h-44 w-[130%] rounded-full bg-gradient-to-r from-emerald-500/15 via-teal-400/18 to-amber-500/18 blur-3xl" />
            <div className="animate-ribbon-glide absolute -left-20 bottom-1/4 h-36 w-[125%] rounded-full bg-gradient-to-r from-amber-500/12 via-emerald-400/15 to-teal-500/15 blur-3xl" />
          </motion.div>
        ) : null}

        {category === 'Academic & DSA' ? (
          <motion.div
            key="fx-dsa"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 overflow-hidden"
          >
            {CODE_TOKENS.map((tok, i) => (
              <span
                key={tok}
                className="absolute font-mono text-xs text-emerald-400/35"
                style={{
                  left: `${(i * 8.3 + 4) % 94}%`,
                  top: `${(i * 19) % 80}%`,
                  animation: `codeRainFall ${6 + (i % 4) * 1.6}s linear ${(i % 5) * 0.8}s infinite`,
                }}
              >
                {tok}
              </span>
            ))}
          </motion.div>
        ) : null}

        {category === 'Source Pending' ? (
          <motion.div
            key="fx-pending"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, rgba(245,158,11,0.06) 0px, rgba(245,158,11,0.06) 2px, transparent 2px, transparent 26px)',
            }}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
