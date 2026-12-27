import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

const CANDIDATES = [
  { id: 'A', name: 'Candidate A', party: 'Innovation Guild' },
  { id: 'B', name: 'Candidate B', party: 'Open Science Forum' },
  { id: 'C', name: 'Candidate C', party: 'Campus Builders' },
];

/**
 * Interactive duplicate-vote-blocking ballot preview for Online Voting System.
 */
export function OnlineVotingDemo() {
  const [voterId, setVoterId] = useState('V101');
  const [votedIds, setVotedIds] = useState({});
  const [tally, setTally] = useState({ A: 2, B: 1, C: 1 });
  const [msg, setMsg] = useState({ type: 'idle', text: 'Enter a Voter ID and cast a single ballot.' });

  const total = Object.values(tally).reduce((a, b) => a + b, 0) || 1;

  const cast = (cid) => {
    const vid = voterId.trim().toUpperCase();
    if (vid.length < 3) {
      setMsg({ type: 'err', text: 'Voter ID must be at least 3 characters.' });
      return;
    }
    if (votedIds[vid]) {
      setMsg({ type: 'err', text: `Duplicate vote blocked: ${vid} already voted for Candidate ${votedIds[vid]}.` });
      return;
    }
    setVotedIds((prev) => ({ ...prev, [vid]: cid }));
    setTally((prev) => ({ ...prev, [cid]: prev[cid] + 1 }));
    setMsg({ type: 'ok', text: `Vote recorded for ${vid} → Candidate ${cid}. Try clicking again to test duplicate lock!` });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-xs text-muted">
          <span className="font-mono">Voter ID:</span>
          <input
            type="text"
            value={voterId}
            onChange={(e) => setVoterId(e.target.value)}
            className="w-28 rounded-lg border border-line bg-surface-elevated px-2.5 py-1.5 font-mono text-xs text-ink uppercase"
          />
        </label>
        <span className="ml-auto font-mono text-[10.5px] text-subtle">
          Full Tkinter + SQLite + PBKDF2 app in repo
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {CANDIDATES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => cast(c.id)}
            className="rounded-xl border border-line bg-surface p-3 text-left hover:border-emerald-400/55 transition-colors"
          >
            <p className="text-xs font-bold text-ink">{c.name}</p>
            <p className="font-mono text-[10px] text-subtle">{c.party}</p>
            <span className="mt-2 inline-block rounded-lg bg-emerald-500/15 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-emerald-300">
              Vote ({tally[c.id]})
            </span>
          </button>
        ))}
      </div>

      <div
        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
          msg.type === 'ok'
            ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
            : msg.type === 'err'
              ? 'border-amber-400/45 bg-amber-500/10 text-amber-300'
              : 'border-line bg-surface text-muted'
        }`}
      >
        {msg.type === 'err' ? <ShieldAlert className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
        <span>{msg.text}</span>
      </div>

      <div className="space-y-1.5 rounded-2xl border border-line bg-surface p-3">
        {CANDIDATES.map((c) => {
          const pct = (tally[c.id] / total) * 100;
          return (
            <div key={c.id} className="text-[11px] font-mono">
              <div className="flex justify-between mb-0.5">
                <span className="text-ink">{c.name}</span>
                <span className="text-emerald-400">{tally[c.id]} ({pct.toFixed(0)}%)</span>
              </div>
              <div className="h-1.5 rounded-full bg-surface-elevated overflow-hidden">
                <div
                  style={{ width: `${pct.toFixed(1)}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-all duration-300"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
