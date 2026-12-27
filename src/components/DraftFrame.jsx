import { useRef } from 'react';
import { useInView } from 'framer-motion';

/**
 * Figma-style selection bounding-box flash overlay that briefly traces
 * corner anchor nodes, frame label, and dimension pill when scrolled into view.
 */
export function DraftFrame({ children, label = 'Frame', size = 'auto', className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <div ref={ref} className={`relative ${className}`}>
      {children}
      {inView ? (
        <div
          aria-hidden="true"
          className="animate-draft-flash pointer-events-none absolute -inset-1.5 rounded-xl border border-rose-400/70"
        >
          {/* Top-left frame label */}
          <span className="absolute -top-5 left-0 rounded bg-rose-600 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white">
            {label}
          </span>
          {/* Bottom-center dimension pill */}
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded bg-orange-600 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white whitespace-nowrap">
            {size}
          </span>
          {/* Corner anchor squares */}
          <span className="absolute -left-1 -top-1 h-2 w-2 border border-rose-400 bg-[#090607]" />
          <span className="absolute -right-1 -top-1 h-2 w-2 border border-rose-400 bg-[#090607]" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-rose-400 bg-[#090607]" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-rose-400 bg-[#090607]" />
        </div>
      ) : null}
    </div>
  );
}
