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
          className="animate-draft-flash pointer-events-none absolute -inset-1.5 rounded-xl border border-emerald-400/65"
        >
          {/* Top-left frame label */}
          <span className="absolute -top-5 left-0 rounded bg-emerald-500 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#070908]">
            {label}
          </span>
          {/* Bottom-center dimension pill */}
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded bg-amber-500 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#070908] whitespace-nowrap">
            {size}
          </span>
          {/* Corner anchor squares */}
          <span className="absolute -left-1 -top-1 h-2 w-2 border border-emerald-400 bg-[#070908]" />
          <span className="absolute -right-1 -top-1 h-2 w-2 border border-emerald-400 bg-[#070908]" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-emerald-400 bg-[#070908]" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-emerald-400 bg-[#070908]" />
        </div>
      ) : null}
    </div>
  );
}
