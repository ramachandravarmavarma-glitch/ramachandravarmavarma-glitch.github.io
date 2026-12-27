import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const POSITIVE_WORDS = new Set([
  'great', 'awesome', 'amazing', 'love', 'loved', 'excellent', 'fast', 'clean', 'smooth',
  'happy', 'good', 'best', 'brilliant', 'helpful', 'intuitive', 'reliable', 'strong', 'wonderful',
  'super', 'fantastic', 'easy', 'impressive', 'enjoy', 'enjoyed', 'smart', 'beautiful', 'solid',
]);
const NEGATIVE_WORDS = new Set([
  'bad', 'slow', 'bug', 'bugs', 'broken', 'hate', 'hated', 'terrible', 'awful', 'worst',
  'confusing', 'poor', 'hard', 'failed', 'error', 'crash', 'crashed', 'lag', 'laggy', 'issue',
  'frustrating', 'disappointing', 'boring', 'expensive', 'weak', 'clunky', 'ugly', 'difficult',
]);
const SUBJECTIVE_WORDS = new Set([
  'feel', 'think', 'believe', 'amazing', 'terrible', 'love', 'hate', 'best', 'worst', 'beautiful',
  'ugly', 'awesome', 'awful', 'great', 'bad', 'boring', 'impressive', 'frustrating', 'probably', 'very',
]);

const PRESETS = [
  { label: 'Positive', text: 'The new Flask dashboard is super fast, clean, and amazing to use. I really love the smooth animations!' },
  { label: 'Negative', text: 'The app feels slow and buggy. Frequent crash errors make it frustrating and difficult to finish work.' },
  { label: 'Neutral', text: 'The dataset contains 650 rows and 12 columns exported from SQLite on Tuesday at 10 AM.' },
];

function scoreSentence(text) {
  const words = text.toLowerCase().match(/[a-z']+/g) || [];
  if (!words.length) return { polarity: 0, subjectivity: 0, pos: 0, neg: 0 };
  let pos = 0;
  let neg = 0;
  let subj = 0;
  words.forEach((w) => {
    if (POSITIVE_WORDS.has(w)) pos += 1;
    if (NEGATIVE_WORDS.has(w)) neg += 1;
    if (SUBJECTIVE_WORDS.has(w)) subj += 1;
  });
  const polarity = Math.max(-1, Math.min(1, (pos - neg) / Math.max(2, pos + neg)));
  const subjectivity = Math.max(0, Math.min(1, (subj + (pos + neg) * 0.5) / Math.max(3, words.length * 0.45)));
  return { polarity, subjectivity, pos, neg };
}

/**
 * Interactive client-side sentiment polarity & subjectivity preview for SENTIMENTIQ.
 * Clearly labeled as a browser mini-demo; full NLP uses TextBlob + Pandas in the Flask repo.
 */
export function SentimentIQDemo() {
  const [text, setText] = useState(PRESETS[0].text);

  const analysis = useMemo(() => {
    const overall = scoreSentence(text);
    const label = overall.polarity > 0.12 ? 'POSITIVE' : overall.polarity < -0.12 ? 'NEGATIVE' : 'NEUTRAL';
    const sentences = text
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => ({ text: s, ...scoreSentence(s) }));
    return { ...overall, label, sentences };
  }, [text]);

  const polarityPct = ((analysis.polarity + 1) / 2) * 100;
  const subjPct = analysis.subjectivity * 100;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setText(p.text)}
            className="rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted hover:border-accent-blue/50 hover:text-ink transition-colors"
          >
            {p.label} Example
          </button>
        ))}
        <span className="ml-auto rounded-full border border-dashed border-line px-2.5 py-1 font-mono text-[10px] text-subtle">
          Browser Lexicon Preview
        </span>
      </div>

      <textarea
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type any sentence to inspect polarity and subjectivity..."
        className="w-full resize-none rounded-2xl border border-line bg-surface-elevated p-3.5 text-sm text-ink placeholder:text-subtle focus:border-accent-blue focus:outline-none"
      />

      {/* Sentiment badge + gradient rails */}
      <div className="rounded-2xl border border-line bg-surface p-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-subtle">Detected Sentiment</span>
          <span
            className={`rounded-full border px-3 py-0.5 font-mono text-xs font-semibold ${
              analysis.label === 'POSITIVE'
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                : analysis.label === 'NEGATIVE'
                  ? 'border-rose-400/40 bg-rose-500/15 text-rose-300'
                  : 'border-sky-400/40 bg-sky-500/15 text-sky-300'
            }`}
          >
            {analysis.label}
          </span>
        </div>

        <div>
          <div className="flex justify-between font-mono text-[11px] mb-1.5">
            <span className="text-subtle">Polarity [-1.00, +1.00]</span>
            <strong className="text-ink">{analysis.polarity >= 0 ? '+' : ''}{analysis.polarity.toFixed(2)}</strong>
          </div>
          <div className="relative h-2.5 rounded-full bg-gradient-to-r from-rose-500/70 via-slate-500/60 to-emerald-400/80">
            <motion.span
              animate={{ left: `${polarityPct}%` }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#090607] shadow-lg"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between font-mono text-[11px] mb-1.5">
            <span className="text-subtle">Subjectivity [0.00, 1.00]</span>
            <strong className="text-ink">{analysis.subjectivity.toFixed(2)}</strong>
          </div>
          <div className="relative h-2.5 rounded-full bg-gradient-to-r from-sky-500/70 via-indigo-500/70 to-purple-500/80">
            <motion.span
              animate={{ left: `${subjPct}%` }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#090607] shadow-lg"
            />
          </div>
        </div>
      </div>

      {analysis.sentences.length > 0 ? (
        <div className="space-y-1.5">
          {analysis.sentences.slice(0, 3).map((s, idx) => (
            <div key={idx} className="flex items-start justify-between gap-3 rounded-xl border border-line bg-surface-elevated px-3 py-2 text-xs">
              <span className="text-muted line-clamp-1">{s.text}</span>
              <span className="font-mono shrink-0 text-accent-blue">
                {s.polarity >= 0 ? '+' : ''}{s.polarity.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
