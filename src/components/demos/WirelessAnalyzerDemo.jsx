import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const STANDARDS = [
  { name: '5G NR', speed: 95, range: 62, latency: 95, power: 48, security: 92 },
  { name: 'Wi-Fi 6 (802.11ax)', speed: 86, range: 45, latency: 84, power: 58, security: 88 },
  { name: '4G LTE', speed: 70, range: 76, latency: 68, power: 52, security: 80 },
  { name: 'LoRaWAN', speed: 12, range: 98, latency: 28, power: 98, security: 74 },
  { name: 'Bluetooth LE', speed: 24, range: 26, latency: 72, power: 95, security: 72 },
  { name: 'Zigbee Mesh', speed: 18, range: 52, latency: 62, power: 92, security: 76 },
];

/**
 * Multi-criteria wireless network scoring preview for Wireless Network Analyzer.
 */
export function WirelessAnalyzerDemo() {
  const [weights, setWeights] = useState({ speed: 75, range: 55, latency: 65, power: 40, security: 80 });

  const ranked = useMemo(() => {
    const sum = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
    return STANDARDS.map((s) => {
      const score =
        (s.speed * weights.speed +
          s.range * weights.range +
          s.latency * weights.latency +
          s.power * weights.power +
          s.security * weights.security) /
        sum;
      return { ...s, score };
    }).sort((a, b) => b.score - a.score);
  }, [weights]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {Object.keys(weights).map((key) => (
          <label key={key} className="rounded-xl border border-line bg-surface p-2 text-center">
            <span className="block font-mono text-[9.5px] uppercase text-subtle">
              {key}: <strong className="text-ink">{weights[key]}</strong>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={weights[key]}
              onChange={(e) => setWeights((prev) => ({ ...prev, [key]: Number(e.target.value) }))}
              className="mt-1.5 w-full accent-emerald-400"
            />
          </label>
        ))}
      </div>

      <div className="space-y-2">
        {ranked.map((item, idx) => (
          <div key={item.name} className="rounded-xl border border-line bg-surface p-2.5">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-ink">
                <span className="font-mono text-subtle mr-2">#{idx + 1}</span>
                {item.name}
              </span>
              <span className={`font-mono font-bold ${idx === 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {item.score.toFixed(1)}
              </span>
            </div>
            <div className="h-2 rounded-full bg-surface-elevated overflow-hidden">
              <motion.div
                animate={{ width: `${item.score}%` }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                className={`h-full rounded-full ${
                  idx === 0 ? 'bg-gradient-to-r from-emerald-400 to-amber-400' : 'bg-emerald-500/70'
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="font-mono text-[10.5px] text-subtle">
        Weighted scoring demo; full Random Forest classifier (`wireless_rf_model.pkl`) lives in the Flask repo.
      </p>
    </div>
  );
}
