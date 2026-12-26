import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Exact OLS Linear Regression weights and StandardScaler params extracted directly
 * from Desktop/estateai/models/model_metrics.json and models/preprocessor.pkl.
 */
const INTERCEPT = 26105752.01884651;
const SCALER_MEAN = { area: 2014.4712, bedrooms: 3.0173, bathrooms: 2.5712, floors: 1.9904, parking: 1.0846 };
const SCALER_SCALE = { area: 644.8425, bedrooms: 0.8307, bathrooms: 0.8382, floors: 0.9082, parking: 0.8839 };
const NUM_COEF = {
  area: 6989944.85625966,
  bedrooms: 241422.8463951161,
  bathrooms: 93666.48213595338,
  floors: 59709.44239837225,
  parking: 353049.59161796723,
};
const LOC_COEF = {
  'Bandra West, Mumbai': 21146746.21,
  'Andheri East, Mumbai': 6286292.55,
  'Koramangala, Bangalore': 4250079.55,
  'Indiranagar, Bangalore': 2209172.9,
  'Cyber City, Gurgaon': -5138880.91,
  'Whitefield, Bangalore': -8417919.6,
  'Gachibowli, Hyderabad': -9848607.36,
  'Kothrud, Pune': -10486883.35,
};
const FURNISH_COEF = {
  Furnished: 40462.9,
  'Semi-Furnished': -123476.33,
  Unfurnished: 83013.43,
};

function formatINR(value) {
  const safe = Math.max(0, Math.round(value));
  if (safe >= 10000000) return `₹${(safe / 10000000).toFixed(2)} Cr`;
  return `₹${(safe / 100000).toFixed(2)} L`;
}

/**
 * Real-time client-side inference demo running EstateAI's trained OLS weights.
 */
export function EstateAIDemo() {
  const [area, setArea] = useState(1850);
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [floors, setFloors] = useState(2);
  const [parking, setParking] = useState(1);
  const [location, setLocation] = useState('Koramangala, Bangalore');
  const [ac, setAc] = useState(true);
  const [furnishing, setFurnishing] = useState('Semi-Furnished');

  const estimate = useMemo(() => {
    let price = INTERCEPT;
    price += ((area - SCALER_MEAN.area) / SCALER_SCALE.area) * NUM_COEF.area;
    price += ((bedrooms - SCALER_MEAN.bedrooms) / SCALER_SCALE.bedrooms) * NUM_COEF.bedrooms;
    price += ((bathrooms - SCALER_MEAN.bathrooms) / SCALER_SCALE.bathrooms) * NUM_COEF.bathrooms;
    price += ((floors - SCALER_MEAN.floors) / SCALER_SCALE.floors) * NUM_COEF.floors;
    price += ((parking - SCALER_MEAN.parking) / SCALER_SCALE.parking) * NUM_COEF.parking;
    price += LOC_COEF[location] || 0;
    price += ac ? 69693.94 : -69693.94;
    price += 300998.83; // main_road_yes baseline
    price += FURNISH_COEF[furnishing] || 0;
    return Math.max(1500000, price);
  }, [area, bedrooms, bathrooms, floors, parking, location, ac, furnishing]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="flex justify-between text-[11px] font-mono uppercase tracking-wider text-subtle mb-1">
            <span>Area</span>
            <strong className="text-ink">{area} sq ft</strong>
          </span>
          <input
            type="range"
            min={700}
            max={4000}
            step={50}
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
        </label>

        <label className="block">
          <span className="block text-[11px] font-mono uppercase tracking-wider text-subtle mb-1">
            Metro Corridor
          </span>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-xl border border-line bg-surface-elevated px-3 py-1.5 text-xs text-ink"
          >
            {Object.keys(LOC_COEF).map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-3 gap-2 sm:col-span-2">
          {[
            { label: 'Beds', val: bedrooms, set: setBedrooms, min: 1, max: 6 },
            { label: 'Baths', val: bathrooms, set: setBathrooms, min: 1, max: 5 },
            { label: 'Parking', val: parking, set: setParking, min: 0, max: 4 },
          ].map((ctrl) => (
            <label key={ctrl.label} className="rounded-xl border border-line bg-surface p-2.5 text-center">
              <span className="block font-mono text-[10px] uppercase text-subtle">
                {ctrl.label}: <strong className="text-ink">{ctrl.val}</strong>
              </span>
              <input
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                value={ctrl.val}
                onChange={(e) => ctrl.set(Number(e.target.value))}
                className="mt-1.5 w-full accent-purple-400"
              />
            </label>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:col-span-2 flex-wrap">
          <select
            value={furnishing}
            onChange={(e) => setFurnishing(e.target.value)}
            className="rounded-xl border border-line bg-surface-elevated px-3 py-1.5 text-xs text-ink"
          >
            {Object.keys(FURNISH_COEF).map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setAc((v) => !v)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              ac ? 'border-sky-400/50 bg-sky-500/15 text-sky-300' : 'border-line bg-surface text-muted'
            }`}
          >
            AC: {ac ? 'Yes' : 'No'}
          </button>
          <button
            type="button"
            onClick={() => setFloors((f) => (f >= 4 ? 1 : f + 1))}
            className="rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted hover:text-ink"
          >
            Floors: {floors}
          </button>
        </div>
      </div>

      {/* Live valuation display */}
      <motion.div
        key={`${estimate}`}
        initial={{ scale: 0.98, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.18 }}
        className="rounded-2xl border border-accent-emerald/35 bg-gradient-to-br from-emerald-500/15 to-amber-500/15 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
      >
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-wider text-accent-blue">
            Estimated Property Valuation
          </p>
          <p className="font-display text-3xl sm:text-4xl font-bold text-ink mt-0.5 tabular-nums">
            {formatINR(estimate)}
          </p>
          <p className="font-mono text-[11px] text-subtle mt-1">
            ₹{Math.round(estimate).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="text-left sm:text-right font-mono text-[11px] text-muted space-y-1">
          <p>Real OLS weights from repo</p>
          <p className="text-emerald-400">Test R² = 0.9053 (650 samples)</p>
        </div>
      </motion.div>
    </div>
  );
}
