import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Glowing thin vertical light rails pinned along the far left & right viewport edges
 * that fill smoothly as you scroll through the portfolio.
 */
export function ViewportEdgeRails() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="pointer-events-none fixed left-0 top-0 bottom-0 z-40 hidden sm:block w-[2px] origin-top bg-gradient-to-b from-emerald-400 via-teal-400 to-amber-400 shadow-[0_0_16px_rgba(16,185,129,0.7)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="pointer-events-none fixed right-0 top-0 bottom-0 z-40 hidden sm:block w-[2px] origin-top bg-gradient-to-b from-amber-400 via-emerald-400 to-teal-400 shadow-[0_0_16px_rgba(245,158,11,0.7)]"
      />
    </>
  );
}
