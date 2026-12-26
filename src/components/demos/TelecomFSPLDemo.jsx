import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const C = 299792458; // speed of light m/s
const GEN_PRESETS = [
  { label: '1G AMPS', freqMHz: 850, distKm: 10 },
  { label: '2G GSM', freqMHz: 900, distKm: 8 },
  { label: '3G UMTS', freqMHz: 2100, distKm: 4 },
  { label: '4G LTE', freqMHz: 1800, distKm: 2.5 },
  { label: '5G Mid', freqMHz: 3500, distKm: 1.2 },
  { label: '5G mmWave', freqMHz: 28000, distKm: 0.3 },
];

/**
 * Real FSPL (Free-Space Path Loss) & RF wavelength calculator from 1G-to-5G-Comparison-System.
 */
export function TelecomFSPLDemo() {
  const [freqMHz, setFreqMHz] = useState(3500);
  const [distKm, setDistKm] = useState(1.2);
  const [txDbm, setTxDbm] = useState(30);

  const math = useMemo(() => {
    const f = Math.max(1, freqMHz);
    const d = Math.max(0.05, distKm);
    const fspl = 32.44 + 20 * Math.log10(d) + 20 * Math.log10(f);
    const rx = txDbm - fspl;
    const wavelengthM = C / (f * 1e6);
    const quarterWaveMm = (wavelengthM / 4) * 1000;
    return { fspl, rx, wavelengthM, quarterWaveMm };
  }, [freqMHz, distKm, txDbm]);

  // Animated decaying sine wave path
  const wavePath = useMemo(() => {
    const pts = [];
    const freqNorm = Math.min(9, Math.max(2, Math.log10(freqMHz) * 2.1));
    const decay = Math.min(2.6, Math.max(0.35, math.fspl / 68));
    for (let x = 0; x <= 420; x += 4) {
      const t = x / 420;
      const amp = 46 * Math.exp(-decay * t);
      const y = 58 + Math.sin(t * Math.PI * 2 * freqNorm) * amp;
      pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [freqMHz, math.fspl]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {GEN_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setFreqMHz(preset.freqMHz);
              setDistKm(preset.distKm);
            }}
            className={`rounded-xl px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
              freqMHz === preset.freqMHz
                ? 'bg-gradient-to-r from-emerald-600 to-amber-600 text-white'
                : 'border border-line bg-surface text-muted hover:text-ink'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="rounded-xl border border-line bg-surface p-3">
          <span className="flex justify-between font-mono text-[10px] uppercase text-subtle">
            <span>Freq (MHz)</span>
            <strong className="text-ink">{freqMHz}</strong>
          </span>
          <input
            type="range"
            min={300}
            max={28000}
            step={100}
            value={freqMHz}
            onChange={(e) => setFreqMHz(Number(e.target.value))}
            className="mt-2 w-full accent-sky-400"
          />
        </label>
        <label className="rounded-xl border border-line bg-surface p-3">
          <span className="flex justify-between font-mono text-[10px] uppercase text-subtle">
            <span>Distance (km)</span>
            <strong className="text-ink">{distKm}</strong>
          </span>
          <input
            type="range"
            min={0.1}
            max={20}
            step={0.1}
            value={distKm}
            onChange={(e) => setDistKm(Number(e.target.value))}
            className="mt-2 w-full accent-purple-400"
          />
        </label>
        <label className="rounded-xl border border-line bg-surface p-3">
          <span className="flex justify-between font-mono text-[10px] uppercase text-subtle">
            <span>TX Power (dBm)</span>
            <strong className="text-ink">{txDbm}</strong>
          </span>
          <input
            type="range"
            min={0}
            max={46}
            value={txDbm}
            onChange={(e) => setTxDbm(Number(e.target.value))}
            className="mt-2 w-full accent-cyan-400"
          />
        </label>
      </div>

      {/* Live attenuated wave SVG */}
      <div className="rounded-2xl border border-line bg-[#060b18] p-3 overflow-hidden">
        <svg viewBox="0 0 420 116" className="w-full h-28" role="img" aria-label="Attenuated radio signal envelope">
          <defs>
            <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <line x1="0" y1="58" x2="420" y2="58" stroke="rgba(148,163,184,0.18)" strokeDasharray="4 4" />
          <motion.path
            key={`${freqMHz}-${distKm}`}
            d={wavePath}
            fill="none"
            stroke="url(#waveGrad)"
            strokeWidth="2.4"
            initial={{ pathLength: 0.15, opacity: 0.5 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono">
        <div className="rounded-xl border border-line bg-surface-elevated p-2.5">
          <p className="text-[10px] text-subtle uppercase">FSPL</p>
          <p className="text-sm font-bold text-accent-blue mt-0.5">{math.fspl.toFixed(1)} dB</p>
        </div>
        <div className="rounded-xl border border-line bg-surface-elevated p-2.5">
          <p className="text-[10px] text-subtle uppercase">RX Signal</p>
          <p className="text-sm font-bold text-accent-purple mt-0.5">{math.rx.toFixed(1)} dBm</p>
        </div>
        <div className="rounded-xl border border-line bg-surface-elevated p-2.5">
          <p className="text-[10px] text-subtle uppercase">Wavelength λ</p>
          <p className="text-sm font-bold text-ink mt-0.5">
            {math.wavelengthM >= 0.1 ? `${(math.wavelengthM * 100).toFixed(1)} cm` : `${(math.wavelengthM * 1000).toFixed(1)} mm`}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-surface-elevated p-2.5">
          <p className="text-[10px] text-subtle uppercase">Antenna λ/4</p>
          <p className="text-sm font-bold text-accent-cyan mt-0.5">{math.quarterWaveMm.toFixed(1)} mm</p>
        </div>
      </div>
    </div>
  );
}
