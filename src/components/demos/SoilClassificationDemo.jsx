import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const PROFILES = {
  Alluvial: { ph: 6.8, n: 72, p: 48, k: 55, m: 42, crops: ['Rice', 'Wheat', 'Sugarcane', 'Maize'] },
  Black: { ph: 7.7, n: 54, p: 36, k: 78, m: 52, crops: ['Cotton', 'Soybean', 'Jowar', 'Sunflower'] },
  Clay: { ph: 6.4, n: 64, p: 42, k: 62, m: 68, crops: ['Paddy', 'Cabbage', 'Broccoli', 'Wheat'] },
  Loamy: { ph: 6.5, n: 82, p: 58, k: 68, m: 48, crops: ['Vegetables', 'Wheat', 'Pulses', 'Tomatoes'] },
  Red: { ph: 5.6, n: 38, p: 26, k: 34, m: 32, crops: ['Groundnut', 'Millets', 'Pulses', 'Cashew'] },
  Sandy: { ph: 6.2, n: 24, p: 18, k: 22, m: 16, crops: ['Watermelon', 'Peanuts', 'Carrots', 'Millet'] },
};

/**
 * Interactive soil classifier preview matching train_model.py synthetic centroids.
 */
export function SoilClassificationDemo() {
  const [ph, setPh] = useState(6.5);
  const [n, setN] = useState(78);
  const [p, setP] = useState(52);
  const [k, setK] = useState(64);
  const [m, setM] = useState(48);

  const ranked = useMemo(() => {
    const scores = Object.entries(PROFILES).map(([soil, c]) => {
      const dist =
        Math.pow((ph - c.ph) / 0.7, 2) +
        Math.pow((n - c.n) / 18, 2) +
        Math.pow((p - c.p) / 14, 2) +
        Math.pow((k - c.k) / 16, 2) +
        Math.pow((m - c.m) / 14, 2);
      return { soil, weight: Math.exp(-0.45 * dist), crops: c.crops };
    });
    const sum = scores.reduce((a, b) => a + b.weight, 0) || 1;
    return scores
      .map((s) => ({ ...s, prob: (s.weight / sum) * 100 }))
      .sort((a, b) => b.prob - a.prob);
  }, [ph, n, p, k, m]);

  const best = ranked[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { label: 'pH', val: ph, set: setPh, min: 4.5, max: 9.0, step: 0.1 },
          { label: 'N', val: n, set: setN, min: 10, max: 110, step: 1 },
          { label: 'P', val: p, set: setP, min: 10, max: 85, step: 1 },
          { label: 'K', val: k, set: setK, min: 10, max: 100, step: 1 },
          { label: 'Moist %', val: m, set: setM, min: 8, max: 85, step: 1 },
        ].map((s) => (
          <label key={s.label} className="rounded-xl border border-line bg-surface p-2 text-center">
            <span className="block font-mono text-[10px] uppercase text-subtle">
              {s.label}: <strong className="text-ink">{s.val}</strong>
            </span>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={s.val}
              onChange={(e) => s.set(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-400"
            />
          </label>
        ))}
      </div>

      <div className="rounded-2xl border border-emerald-400/35 bg-surface p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase text-subtle">Predicted Soil Class</p>
            <p className="font-display text-2xl font-bold text-emerald-400">{best.soil} Soil</p>
          </div>
          <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
            {best.prob.toFixed(1)}% match
          </span>
        </div>

        <div className="space-y-1.5">
          {ranked.slice(0, 4).map((row) => (
            <div key={row.soil} className="text-[11px]">
              <div className="flex justify-between font-mono mb-0.5">
                <span className="text-ink">{row.soil}</span>
                <span className="text-muted">{row.prob.toFixed(1)}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-surface-elevated overflow-hidden">
                <div
                  style={{ width: `${row.prob.toFixed(1)}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>

        <p className="font-mono text-[10.5px] text-subtle">
          Crops: {best.crops.join(', ')} · Flask RandomForest repo scored 94.4% on 900 synthetic rows.
        </p>
      </div>
    </div>
  );
}
