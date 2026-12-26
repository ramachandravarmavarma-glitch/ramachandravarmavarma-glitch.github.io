import { motion } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';

/**
 * Custom 404 fallback page shown for unknown client routes (e.g. /missing or #/404).
 */
export function NotFoundPage({ onGoHome }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-mesh-grid opacity-60"
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="glass-card relative max-w-lg rounded-3xl p-8 sm:p-12"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-blue/40 bg-accent-blue/10 text-accent-blue">
          <Compass className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-purple">
          Error 404 · Route Not Found
        </p>
        <h1 className="mt-3 font-display text-6xl sm:text-7xl font-bold text-gradient">
          404
        </h1>
        <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
          The page or route you tried to open doesn&apos;t exist on this portfolio. Head back home
          to explore projects, skills, and contact details.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="btn-primary mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio Home
        </button>
      </motion.div>
    </main>
  );
}
