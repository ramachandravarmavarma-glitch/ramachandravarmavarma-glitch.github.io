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
        className="pointer-events-none fixed left-0 top-0 bottom-0 z-40 hidden sm:block w-[2px] origin-top bg-gradient-to-b from-rose-400 via-pink-400 to-orange-400 shadow-[0_0_16px_rgba(244,63,94,0.72)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="pointer-events-none fixed right-0 top-0 bottom-0 z-40 hidden sm:block w-[2px] origin-top bg-gradient-to-b from-orange-400 via-rose-400 to-pink-400 shadow-[0_0_16px_rgba(249,115,22,0.72)]"
      />
    </>
  );
}
