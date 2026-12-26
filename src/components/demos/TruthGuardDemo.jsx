import { useMemo, useState } from 'react';

const CLICKBAIT_CUES = ['shocking', 'secret', 'miracle', 'exposed', 'guaranteed', 'unbelievable', 'instant', 'doctors hate', '100% free', 'breaking!!!'];
const NEUTRAL_CUES = ['reported', 'study', 'dataset', 'university', 'according', 'published', 'official', 'percent', 'researchers', 'survey'];

/**
 * Educational cue-inspection demo for TruthGuard AI (transparently NOT a live trained benchmark).
 */
export function TruthGuardDemo() {
  const [headline, setHeadline] = useState('University researchers published a new survey dataset according to official report.');

  const result = useMemo(() => {
    const lower = headline.toLowerCase();
    const redFlags = CLICKBAIT_CUES.filter((w) => lower.includes(w));
    const grounded = NEUTRAL_CUES.filter((w) => lower.includes(w));
    const score = Math.max(0, Math.min(100, 50 + grounded.length * 14 - redFlags.length * 18));
    const verdict = score >= 60 ? 'Lower Risk Cues' : score <= 40 ? 'High Clickbait Cues' : 'Mixed / Unclear';
    return { redFlags, grounded, score, verdict };
  }, [headline]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setHeadline('SHOCKING secret miracle method guaranteed instant results exposed!!!')}
          className="rounded-xl border border-line bg-surface px-2.5 py-1 text-[11px] text-muted hover:text-ink"
        >
          Clickbait Sample
        </button>
        <button
          type="button"
          onClick={() => setHeadline('University researchers published a new survey dataset according to official report.')}
          className="rounded-xl border border-line bg-surface px-2.5 py-1 text-[11px] text-muted hover:text-ink"
        >
          Neutral Sample
        </button>
      </div>

      <textarea
        rows={2}
        value={headline}
        onChange={(e) => setHeadline(e.target.value)}
        className="w-full resize-none rounded-xl border border-line bg-surface-elevated p-3 text-xs text-ink focus:border-accent-emerald focus:outline-none"
      />

      <div className="rounded-2xl border border-line bg-surface p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-subtle">Cue Balance Index</span>
          <span className={`font-mono font-bold ${result.score >= 60 ? 'text-emerald-400' : result.score <= 40 ? 'text-amber-400' : 'text-teal-300'}`}>
            {result.verdict} ({result.score}%)
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-surface-elevated overflow-hidden">
          <div
            style={{ width: `${result.score}%` }}
            className="h-full bg-gradient-to-r from-amber-500 via-teal-400 to-emerald-400 transition-all duration-300"
          />
        </div>
        <p className="font-mono text-[10.5px] text-subtle">
          Educational UI cue demo only — full TF-IDF + MLP lab runs in Flask repo (24-record demo dataset).
        </p>
      </div>
    </div>
  );
}
