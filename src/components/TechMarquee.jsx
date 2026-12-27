const DEFAULT_ITEMS = [
  'PYTHON',
  'FLASK',
  'SCIKIT-LEARN',
  'NUMPY',
  'PANDAS',
  'SQL',
  'C++',
  'REACT',
  'OPENCV',
  'MEDIAPIPE',
  'YOLOV8',
  'CHART.JS',
  'TAILWIND',
  'THREE.JS',
];

/**
 * Infinite bold condensed tech-stack marquee ribbon inspired by editorial motion sites.
 */
export function TechMarquee({ items = DEFAULT_ITEMS, reverse = false }) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-label="Technology stack ticker"
      className="relative overflow-hidden border-y border-line bg-surface py-4 sm:py-5 backdrop-blur-md select-none"
    >
      <div
        className="animate-marquee items-center gap-8 sm:gap-12"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 sm:gap-12 shrink-0">
            <span className="font-condensed text-2xl sm:text-3xl font-extrabold italic tracking-wide text-ink/90 uppercase">
              {item}
            </span>
            <span className="h-2.5 w-2.5 rotate-45 bg-gradient-to-tr from-emerald-400 to-amber-400 shadow-glow shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
