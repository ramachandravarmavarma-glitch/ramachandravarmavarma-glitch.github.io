import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, StepForward } from 'lucide-react';

const SORTED_IDS = [101, 104, 108, 112, 119, 125, 134, 142, 156, 163, 178, 190];

function buildSearchSteps(algo, target) {
  const steps = [];
  if (algo === 'linear') {
    for (let i = 0; i < SORTED_IDS.length; i += 1) {
      const found = SORTED_IDS[i] === target;
      steps.push({ active: i, low: 0, high: SORTED_IDS.length - 1, found, comps: i + 1, done: found });
      if (found) return steps;
    }
    steps.push({ active: -1, low: 0, high: -1, found: false, comps: SORTED_IDS.length, done: true });
    return steps;
  }
  let low = 0;
  let high = SORTED_IDS.length - 1;
  let comps = 0;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comps += 1;
    if (SORTED_IDS[mid] === target) {
      steps.push({ active: mid, low, high, found: true, comps, done: true });
      return steps;
    }
    steps.push({ active: mid, low, high, found: false, comps, done: false });
    if (SORTED_IDS[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  steps.push({ active: -1, low, high, found: false, comps, done: true });
  return steps;
}

/**
 * Real step-by-step Linear vs Binary Search visualizer for AlgorBiblio.
 */
export function AlgorBiblioDemo() {
  const [algo, setAlgo] = useState('binary');
  const [target, setTarget] = useState(156);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = buildSearchSteps(algo, target);
  const current = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [algo, target]);

  useEffect(() => {
    if (!playing) return undefined;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setStepIdx((i) => i + 1), 620);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, steps.length]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {['binary', 'linear'].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setAlgo(key)}
              className={`rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                algo === key
                  ? 'bg-gradient-to-r from-emerald-600 to-amber-600 text-white'
                  : 'border border-line bg-surface text-muted hover:text-ink'
              }`}
            >
              {key === 'binary' ? 'Binary Search O(log n)' : 'Linear Search O(n)'}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-muted">
          <span>Target Book ID:</span>
          <select
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1.5 font-mono text-xs text-ink"
          >
            {SORTED_IDS.map((id) => (
              <option key={id} value={id}>#{id}</option>
            ))}
            <option value={149}>#149 (Not Found)</option>
          </select>
        </label>
      </div>

      {/* Animated array cells */}
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 rounded-2xl border border-line bg-surface p-4">
        {SORTED_IDS.map((id, idx) => {
          const isPruned = algo === 'binary' && (idx < current.low || idx > current.high);
          const isActive = idx === current.active;
          const isFound = isActive && current.found;

          return (
            <motion.div
              key={id}
              layout
              animate={{
                scale: isActive ? 1.07 : 1,
                opacity: isPruned && !isFound ? 0.28 : 1,
              }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className={`rounded-xl border px-2 py-3 text-center font-mono text-xs transition-colors ${
                isFound
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-lg'
                  : isActive
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200 shadow-glow'
                    : 'border-line bg-surface-elevated text-ink'
              }`}
            >
              <div className="text-[10px] text-subtle mb-0.5">[{idx}]</div>
              <div className="font-bold">{id}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Controls & live stats */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
          >
            <Play className="h-3.5 w-3.5" />
            {playing ? 'Pause' : 'Play Trace'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(i + 1, steps.length - 1));
            }}
            className="btn-ghost inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            <StepForward className="h-3.5 w-3.5" />
            Step
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="btn-ghost inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-muted">
            Comparisons: <strong className="text-accent-blue">{current.comps}</strong>
          </span>
          <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11px]">
            {current.found
              ? `Found #${target} at index ${current.active}`
              : current.done
                ? `#${target} not in catalog`
                : `Step ${stepIdx + 1}/${steps.length}`}
          </span>
        </div>
      </div>
    </div>
  );
}
