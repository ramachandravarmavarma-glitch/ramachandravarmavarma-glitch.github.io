import { useMemo, useState } from 'react';

const OFFERS = {
  Jaipur: [
    { hotel: 'Hawa Courtyard', supplier: 'StayGrid', price: 2950, rating: 4.4, dist: 1.2 },
    { hotel: 'Hawa Courtyard', supplier: 'DirectStay', price: 3200, rating: 4.4, dist: 1.2 },
    { hotel: 'Pink City Retreat', supplier: 'RoomHub', price: 4600, rating: 4.8, dist: 0.9 },
    { hotel: 'Amber Valley Inn', supplier: 'DirectStay', price: 2100, rating: 4.0, dist: 3.8 },
  ],
  Goa: [
    { hotel: 'Palolem Tide Lodge', supplier: 'StayGrid', price: 3550, rating: 4.5, dist: 0.5 },
    { hotel: 'Calangute Breeze', supplier: 'RoomHub', price: 2700, rating: 4.1, dist: 1.4 },
    { hotel: 'Anjuna Cliff Suites', supplier: 'DirectStay', price: 5400, rating: 4.9, dist: 0.7 },
  ],
  Manali: [
    { hotel: 'Cedar View Cabin', supplier: 'StayGrid', price: 2680, rating: 4.6, dist: 1.1 },
    { hotel: 'Solang Ridge Hotel', supplier: 'DirectStay', price: 4200, rating: 4.8, dist: 2.4 },
    { hotel: 'Old Town Hostel', supplier: 'StayGrid', price: 1400, rating: 4.2, dist: 0.6 },
  ],
};

const SPOTS = {
  Jaipur: ['Amber Fort (₹200)', 'Hawa Mahal (₹100)', 'Nahargarh Sunset (₹150)'],
  Goa: ['Chapora Point (Free)', 'Old Goa Churches (Free)', 'Fort Aguada (₹100)'],
  Manali: ['Hadimba Temple (Free)', 'Jogini Trek (Free)', 'Solang Valley (₹600)'],
};

/**
 * Exact JS port of traveliq/optimizer.py weighted multi-supplier hotel ranker.
 */
export function TravelIQDemo() {
  const [dest, setDest] = useState('Jaipur');
  const [nights, setNights] = useState(3);
  const [budget, setBudget] = useState(12000);
  const [wPrice, setWPrice] = useState(45);
  const [wRating, setWRating] = useState(35);

  const ranked = useMemo(() => {
    const list = OFFERS[dest];
    const minP = Math.min(...list.map((o) => o.price));
    const maxP = Math.max(...list.map((o) => o.price));
    const maxD = Math.max(...list.map((o) => o.dist));
    const wLoc = Math.max(0, 100 - (wPrice + wRating) * 0.5);
    const wSum = wPrice + wRating + wLoc || 1;
    return list
      .map((o) => {
        const pn = maxP === minP ? 1 : 1 - (o.price - minP) / (maxP - minP);
        const rn = o.rating / 5;
        const ln = 1 - o.dist / (maxD + 0.5);
        const score = ((wPrice * pn + wRating * rn + wLoc * ln) / wSum) * 100;
        const total = o.price * nights;
        return { ...o, total, ok: total <= budget, score };
      })
      .sort((a, b) => Number(b.ok) - Number(a.ok) || b.score - a.score);
  }, [dest, nights, budget, wPrice, wRating]);

  const best = ranked[0];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <select
          value={dest}
          onChange={(e) => setDest(e.target.value)}
          className="rounded-xl border border-line bg-surface-elevated px-2.5 py-2 text-ink"
        >
          {Object.keys(OFFERS).map((d) => <option key={d}>{d}</option>)}
        </select>
        <label className="rounded-xl border border-line bg-surface px-2.5 py-1.5 font-mono text-[10px] text-subtle">
          Nights: <strong className="text-ink">{nights}</strong>
          <input type="range" min={1} max={7} value={nights} onChange={(e) => setNights(Number(e.target.value))} className="w-full accent-emerald-400" />
        </label>
        <label className="rounded-xl border border-line bg-surface px-2.5 py-1.5 font-mono text-[10px] text-subtle">
          Budget: <strong className="text-ink">₹{budget.toLocaleString('en-IN')}</strong>
          <input type="range" min={4000} max={30000} step={1000} value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-full accent-amber-400" />
        </label>
        <label className="rounded-xl border border-line bg-surface px-2.5 py-1.5 font-mono text-[10px] text-subtle">
          Price vs Rating: <strong className="text-ink">{wPrice}/{wRating}</strong>
          <input type="range" min={10} max={90} value={wPrice} onChange={(e) => { const v = Number(e.target.value); setWPrice(v); setWRating(100 - v); }} className="w-full accent-teal-400" />
        </label>
      </div>

      <div className="rounded-2xl border border-emerald-400/35 bg-surface p-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase text-subtle">Best Supplier Match</p>
          <p className="font-display text-lg font-bold text-emerald-400">{best.hotel} <span className="font-mono text-xs text-amber-300">via {best.supplier}</span></p>
          <p className="font-mono text-[11px] text-muted">₹{best.total.toLocaleString('en-IN')} for {nights} nights · {best.rating}★ · {best.dist} km</p>
        </div>
        <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
          Score {best.score.toFixed(1)}
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full text-left font-mono text-[11px]">
          <thead className="border-b border-line text-subtle">
            <tr><th className="p-2">Hotel</th><th className="p-2">Supplier</th><th className="p-2">Total</th><th className="p-2">Score</th></tr>
          </thead>
          <tbody>
            {ranked.map((r, i) => (
              <tr key={`${r.hotel}-${r.supplier}`} className={`border-b border-line/50 last:border-0 ${i === 0 ? 'text-emerald-300' : 'text-muted'}`}>
                <td className="p-2">{r.hotel}</td>
                <td className="p-2">{r.supplier}</td>
                <td className="p-2">₹{r.total.toLocaleString('en-IN')}{r.ok ? '' : ' (Over)'}</td>
                <td className="p-2">{r.score.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="font-mono text-[10.5px] text-subtle">
        Top spots: {SPOTS[dest].join(' · ')} — sample supplier prices (no GDS API key).
      </p>
    </div>
  );
}
