import { AnimatePresence, motion } from 'framer-motion';

/**
 * Brief branded boot screen displayed once on initial page load.
 */
export function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070908] text-[#f4f2ec]"
        >
          <div className="relative flex h-20 w-20 items-center justify-center">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
              className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-emerald-400 border-r-amber-400"
            />
            <span className="font-display text-2xl font-extrabold tracking-wider text-gradient">
              RCV
            </span>
          </div>
          <p className="mt-5 font-mono text-xs tracking-[0.28em] uppercase text-stone-400">
            Initializing Studio
          </p>
          <div className="mt-4 h-0.5 w-44 overflow-hidden rounded-full bg-stone-800">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400"
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
