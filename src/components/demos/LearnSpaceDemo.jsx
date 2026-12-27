import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, StepForward } from 'lucide-react';

const DATASET = [
  { x: ['Sunny', 'Warm', 'Normal', 'Strong', 'Warm', 'Same'], y: 'Yes' },
  { x: ['Sunny', 'Warm', 'High', 'Strong', 'Warm', 'Same'], y: 'Yes' },
  { x: ['Rainy', 'Cold', 'High', 'Strong', 'Warm', 'Change'], y: 'No' },
  { x: ['Sunny', 'Warm', 'High', 'Strong', 'Cool', 'Change'], y: 'Yes' },
];

const TRACE = [
  {
    label: 'Initial Boundaries (before any training example)',
    S: ['⟨ Ø, Ø, Ø, Ø, Ø, Ø ⟩'],
    G: ['⟨ ?, ?, ?, ?, ?, ? ⟩'],
    note: 'S starts maximally specific; G starts maximally general.',
  },
  {
    label: 'After #1 (+): Sunny, Warm, Normal, Strong, Warm, Same',
    S: ['⟨ Sunny, Warm, Normal, Strong, Warm, Same ⟩'],
    G: ['⟨ ?, ?, ?, ?, ?, ? ⟩'],
    note: 'Positive example generalizes S directly to match observed attributes.',
  },
  {
    label: 'After #2 (+): Sunny, Warm, High, Strong, Warm, Same',
    S: ['⟨ Sunny, Warm, ?, Strong, Warm, Same ⟩'],
    G: ['⟨ ?, ?, ?, ?, ?, ? ⟩'],
    note: 'Humidity differs (Normal vs High), so S relaxes that slot to ?.',
  },
  {
    label: 'After #3 (−): Rainy, Cold, High, Strong, Warm, Change',
    S: ['⟨ Sunny, Warm, ?, Strong, Warm, Same ⟩'],
    G: ['⟨ Sunny, ?, ?, ?, ?, ? ⟩', '⟨ ?, Warm, ?, ?, ?, ? ⟩', '⟨ ?, ?, ?, ?, ?, Same ⟩'],
    note: 'Negative example specializes G to exclude Rainy/Cold/Change while staying consistent with S.',
  },
  {
    label: 'After #4 (+): Sunny, Warm, High, Strong, Cool, Change',
    S: ['⟨ Sunny, Warm, ?, Strong, ?, ? ⟩'],
    G: ['⟨ Sunny, ?, ?, ?, ?, ? ⟩', '⟨ ?, Warm, ?, ?, ?, ? ⟩'],
    note: 'S relaxes Water & Forecast to ?; inconsistent ⟨?,?,?,?,?,Same⟩ is pruned from G.',
  },
];

/**
 * Interactive step-by-step Candidate Elimination Version Space visualizer for LearnSpace AI.
 */
export function LearnSpaceDemo() {
  const [step, setStep] = useState(0);
  const current = TRACE[step];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full text-left text-[11px] font-mono">
          <thead className="border-b border-line text-subtle">
            <tr>
              <th className="px-2.5 py-2">#</th>
              <th className="px-2.5 py-2">Sky</th>
              <th className="px-2.5 py-2">Temp</th>
              <th className="px-2.5 py-2">Humid</th>
              <th className="px-2.5 py-2">Wind</th>
              <th className="px-2.5 py-2">Water</th>
              <th className="px-2.5 py-2">Forecast</th>
              <th className="px-2.5 py-2">Label</th>
            </tr>
          </thead>
          <tbody>
            {DATASET.map((row, idx) => {
              const active = step === idx + 1;
              const seen = step > idx;
              return (
                <tr
                  key={idx}
                  className={`border-b border-line/50 last:border-0 transition-colors ${
                    active ? 'bg-rose-500/15 text-ink' : seen ? 'text-muted' : 'opacity-45'
                  }`}
                >
                  <td className="px-2.5 py-1.5">{idx + 1}</td>
                  {row.x.map((v, i) => (
                    <td key={i} className="px-2.5 py-1.5">{v}</td>
                  ))}
                  <td className={`px-2.5 py-1.5 font-semibold ${row.y === 'Yes' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {row.y}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-2xl border border-line bg-surface-elevated p-4 space-y-3"
      >
        <p className="text-xs font-semibold text-ink">{current.label}</p>
        <div className="space-y-2 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-rose-500/20 px-2 py-0.5 text-rose-300 font-bold">S{step}</span>
            {current.S.map((h) => (
              <span key={h} className="rounded-lg border border-rose-400/35 bg-rose-500/10 px-2.5 py-1 text-rose-200">{h}</span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-orange-500/20 px-2 py-0.5 text-orange-300 font-bold">G{step}</span>
            {current.G.map((h) => (
              <span key={h} className="rounded-lg border border-orange-400/35 bg-orange-500/10 px-2.5 py-1 text-orange-200">{h}</span>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted">{current.note}</p>
      </motion.div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={step >= TRACE.length - 1}
            onClick={() => setStep((s) => Math.min(TRACE.length - 1, s + 1))}
            className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold disabled:opacity-45"
          >
            <StepForward className="h-3.5 w-3.5" />
            Step Next
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="btn-ghost inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="font-mono text-xs text-subtle">Step {step} / {TRACE.length - 1}</span>
      </div>
    </div>
  );
}
