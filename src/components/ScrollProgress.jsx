import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Hairline scroll-progress indicator pinned along the top viewport edge.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400"
    />
  );
}
