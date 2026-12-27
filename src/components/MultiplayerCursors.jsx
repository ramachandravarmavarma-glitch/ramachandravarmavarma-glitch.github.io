import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const AGENTS = [
  { name: 'AI · ML', status: 'tuning', color: '#10b981', path: { x: ['14vw', '46vw', '30vw', '14vw'], y: ['18vh', '26vh', '62vh', '18vh'] }, dur: 17 },
  { name: 'UI · FX', status: 'framing', color: '#f59e0b', path: { x: ['78vw', '56vw', '84vw', '78vw'], y: ['24vh', '66vh', '52vh', '24vh'] }, dur: 20 },
  { name: 'Python', status: 'building', color: '#2dd4bf', path: { x: ['26vw', '72vw', '62vw', '26vw'], y: ['76vh', '40vh', '80vh', '76vh'] }, dur: 23 },
  { name: 'Vision', status: 'scanning', color: '#a78bfa', path: { x: ['64vw', '22vw', '48vw', '64vw'], y: ['14vh', '44vh', '20vh', '14vh'] }, dur: 21 },
];

/**
 * Ambient Figma-style multiplayer AI agent cursors drifting across desktop screens.
 * Disabled on mobile, when toggled off, or when prefers-reduced-motion is enabled.
 */
export function MultiplayerCursors({ enabled = true }) {
  const reducedMotion = usePrefersReducedMotion();
  if (!enabled || reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 hidden md:block overflow-hidden">
      {AGENTS.map((agent, i) => (
        <motion.div
          key={agent.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.9, 0.9, 0], x: agent.path.x, y: agent.path.y }}
          transition={{
            repeat: Infinity,
            duration: agent.dur,
            delay: i * 1.4,
            ease: 'easeInOut',
          }}
          className="fixed left-0 top-0 flex items-start gap-1"
        >
          {/* Pointer arrow SVG */}
          <svg
            width="16"
            height="18"
            viewBox="0 0 16 18"
            fill="none"
            className="drop-shadow-[0_0_8px_rgba(16,185,129,0.45)]"
          >
            <path
              d="M1.5 1.5L14 7.5L7.8 9.7L5.6 16L1.5 1.5Z"
              fill={agent.color}
              stroke="#070908"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          {/* Collaborator tag */}
          <div className="mt-3 flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#070908] shadow-lg" style={{ backgroundColor: agent.color }}>
            <span>{agent.name}</span>
            <span className="hidden lg:inline opacity-75">· {agent.status}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
