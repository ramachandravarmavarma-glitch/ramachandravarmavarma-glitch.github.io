import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function Word({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] transition-colors">
      {children}
    </motion.span>
  );
}

/**
 * Scroll-scrubbed editorial paragraph whose words light up from dim to crisp ivory
 * as the user scrolls past (mirroring the viral portfolio About sequence).
 */
export function ScrollWordReveal({ text, highlightWords = [], className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  });
  const words = text.split(' ');
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.06);
        const clean = word.toLowerCase().replace(/[^a-z0-9+]/g, '');
        const isHighlight = highlightSet.has(clean);
        return (
          <Word key={`${word}-${idx}`} range={[start, end]} progress={scrollYProgress}>
            <span className={isHighlight ? 'text-gradient font-semibold' : ''}>{word}</span>
          </Word>
        );
      })}
    </p>
  );
}
