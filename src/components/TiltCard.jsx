import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Interactive 3D perspective tilt card with subtle pointer-tracked specular glare.
 * Automatically stays flat on touch devices or when prefers-reduced-motion is on.
 */
export function TiltCard({ children, className = '', maxTilt = 5.5 }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const normX = useMotionValue(0.5);
  const normY = useMotionValue(0.5);
  const smoothX = useSpring(normX, { stiffness: 220, damping: 24, mass: 0.4 });
  const smoothY = useSpring(normY, { stiffness: 220, damping: 24, mass: 0.4 });

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);

  const handleMove = (event) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    normX.set(x);
    normY.set(y);
    setSpot({ x: x * 100, y: y * 100, active: true });
  };

  const handleLeave = () => {
    normX.set(0.5);
    normY.set(0.5);
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        reducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {/* Subtle radial specular spotlight overlay */}
      {!reducedMotion ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(56, 189, 248, 0.14), rgba(167, 139, 250, 0.06) 38%, transparent 70%)`,
          }}
        />
      ) : null}
    </motion.div>
  );
}
