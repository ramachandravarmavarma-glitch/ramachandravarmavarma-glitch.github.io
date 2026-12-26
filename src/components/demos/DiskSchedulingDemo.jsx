import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

function computePath(algo, head, requests, size, direction) {
  if (algo === 'FCFS') return [head, ...requests];
  if (algo === 'SSTF') {
    const pending = [...requests];
    const result = [head];
    let current = head;
    while (pending.length) {
      let bestIdx = 0;
      for (let i = 1; i < pending.length; i += 1) {
        if (Math.abs(current - pending[i]) < Math.abs(current - pending[bestIdx])) bestIdx = i;
      }
      current = pending[bestIdx];
      result.push(current);
      pending.splice(bestIdx, 1);
    }
    return result;
  }
  const left = requests.filter((x) => x < head).sort((a, b) => b - a);
  const right = requests.filter((x) => x >= head).sort((a, b) => a - b);
  if (algo === 'SCAN') {
    const raw = direction === 'right' ? [head, ...right, size - 1, ...left, 0] : [head, ...left, 0, ...right, size - 1];
    return raw.filter((x, i, a) => i === 0 || x !== a[i - 1]);
  }
  const raw = direction === 'right' ? [head, ...right, size - 1, 0, ...left] : [head, ...left, 0, size - 1, ...right];
  return raw.filter((x, i, a) => i === 0 || x !== a[i - 1]);
}

function calcMovement(path) {
  let total = 0;
  for (let i = 1; i < path.length; i += 1) total += Math.abs(path[i] - path[i - 1]);
  return total;
}

/**
 * Interactive OS Disk Scheduling Simulator using exact logic from Rama's React repo.
 */
export function DiskSchedulingDemo() {
  const diskSize = 200;
  const [algo, setAlgo] = useState('SSTF');
  const [head, setHead] = useState(53);
  const [direction, setDirection] = useState('right');
  const [queueText, setQueueText] = useState('98, 183, 37, 122, 14, 124, 65, 67');

  const requests = useMemo(
    () =>
      queueText
        .split(',')
        .map((x) => Number(x.trim()))
        .filter((x) => Number.isInteger(x) && x >= 0 && x < diskSize),
    [queueText]
  );

  const path = useMemo(
    () => computePath(algo, head, requests, diskSize, direction),
    [algo, head, requests, direction]
  );
  const totalSeek = useMemo(() => calcMovement(path), [path]);

  // Build SVG polyline coords
  const W = 560;
  const H = 190;
  const padX = 28;
  const padY = 24;
  const points = path.map((cyl, idx) => {
    const x = padX + (cyl / (diskSize - 1)) * (W - padX * 2);
    const y = padY + (path.length > 1 ? (idx / (path.length - 1)) * (H - padY * 2) : 0);
    return { x, y, cyl };
  });
  const polyD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {['FCFS', 'SSTF', 'SCAN', 'C-SCAN'].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setAlgo(name)}
            className={`rounded-xl px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
              algo === name
                ? 'bg-gradient-to-r from-emerald-600 to-amber-600 text-white'
                : 'border border-line bg-surface text-muted hover:text-ink'
            }`}
          >
            {name}
          </button>
        ))}

        {(algo === 'SCAN' || algo === 'C-SCAN') ? (
          <button
            type="button"
            onClick={() => setDirection((d) => (d === 'right' ? 'left' : 'right'))}
            className="ml-auto rounded-xl border border-line bg-surface px-3 py-1.5 font-mono text-xs text-accent-blue hover:border-accent-blue/50"
          >
            Dir: {direction === 'right' ? 'Right →' : '← Left'}
          </button>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-12">
        <label className="sm:col-span-8 block">
          <span className="block text-[11px] font-mono uppercase tracking-wider text-subtle mb-1">
            Cylinder Queue (0–199)
          </span>
          <input
            type="text"
            value={queueText}
            onChange={(e) => setQueueText(e.target.value)}
            className="w-full rounded-xl border border-line bg-surface-elevated px-3 py-2 font-mono text-xs text-ink focus:border-accent-blue focus:outline-none"
          />
        </label>
        <label className="sm:col-span-4 block">
          <span className="block text-[11px] font-mono uppercase tracking-wider text-subtle mb-1">
            Initial Head: <strong className="text-ink">{head}</strong>
          </span>
          <input
            type="range"
            min={0}
            max={199}
            value={head}
            onChange={(e) => setHead(Number(e.target.value))}
            className="mt-2.5 w-full accent-sky-400"
          />
        </label>
      </div>

      {/* Animated SVG Head Movement Graph */}
      <div className="rounded-2xl border border-line bg-[#060b18] p-3 overflow-hidden">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-44" role="img" aria-label={`${algo} disk head movement graph`}>
          <defs>
            <linearGradient id="seekGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          {[0, 50, 100, 150, 199].map((tick) => {
            const tx = padX + (tick / 199) * (W - padX * 2);
            return (
              <g key={tick}>
                <line x1={tx} y1={12} x2={tx} y2={H - 12} stroke="rgba(148,163,184,0.14)" strokeDasharray="3 4" />
                <text x={tx} y={10} textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  {tick}
                </text>
              </g>
            );
          })}
          {polyD ? (
            <motion.path
              key={`${algo}-${head}-${direction}-${queueText}`}
              d={polyD}
              fill="none"
              stroke="url(#seekGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : null}
          {points.map((pt, i) => (
            <g key={`${pt.cyl}-${i}`}>
              <circle cx={pt.x} cy={pt.y} r={i === 0 ? 5 : 3.8} fill={i === 0 ? '#22d3ee' : '#a78bfa'} />
              <text
                x={pt.x + (pt.cyl > 175 ? -10 : 9)}
                y={pt.y + 3}
                textAnchor={pt.cyl > 175 ? 'end' : 'start'}
                fill="#cbd5e1"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                {pt.cyl}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-muted">
          Total Seek Movement:{' '}
          <strong className="text-accent-blue text-sm">{totalSeek} cylinders</strong>
        </span>
        <span className="text-subtle">
          Avg Seek: <strong className="text-ink">{requests.length ? (totalSeek / requests.length).toFixed(1) : '0'}</strong>
        </span>
      </div>
    </div>
  );
}
