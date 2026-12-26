import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Subtle magnetic dot + ring cursor shown only on desktop fine-pointer devices.
 */
export function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const target = e.target;
      const interactive = target?.closest?.('a, button, input, textarea, select, [role="button"], [data-cursor="pointer"]');
      setHovering(Boolean(interactive));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : hovering ? 1.55 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed -left-5 -top-5 h-10 w-10 rounded-full border border-accent-blue/65 bg-accent-blue/5"
      />
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 1.3 : hovering ? 0.45 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed -left-1 -top-1 h-2 w-2 rounded-full bg-gradient-to-tr from-emerald-400 to-amber-400 shadow-glow"
      />
    </div>
  );
}
