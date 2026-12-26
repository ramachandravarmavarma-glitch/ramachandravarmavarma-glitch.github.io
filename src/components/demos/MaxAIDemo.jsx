import { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Send, Sparkles } from 'lucide-react';

const PERSONAS = [
  { id: 'general', name: 'General Assistant', prefix: 'Helpful summary' },
  { id: 'python', name: 'Python Architect', prefix: 'Clean Python tip' },
  { id: 'ml', name: 'ML Researcher', prefix: 'ML perspective' },
  { id: 'tutor', name: 'Academic Tutor', prefix: 'Step-by-step' },
];

const STARTER = [
  { role: 'ai', persona: 'General Assistant', text: 'Hi! Pick a persona, toggle web grounding, and send a message to preview multi-turn context memory. (UI preview — full Gemini 2.5 Flash runs in the Flask repo.)' },
];

function buildReply(prompt, persona, searchOn) {
  const q = prompt.trim();
  const base =
    persona.id === 'python'
      ? `For "${q}", structure it cleanly with blueprints, typed helpers, and SQLAlchemy context managers.`
      : persona.id === 'ml'
        ? `For "${q}", always split train/test before scaling to prevent data leakage and track MAE alongside R².`
        : persona.id === 'tutor'
          ? `Think of "${q}" in 3 quick steps: define the inputs, trace one small example on paper, then verify edge cases.`
          : `Got your question on "${q}". I remember our previous turns in this thread so you can ask follow-ups.`;
  return searchOn ? `[Web grounding simulated] ${persona.prefix}: ${base}` : `${persona.prefix}: ${base}`;
}

/**
 * Interactive multi-turn persona & context memory UI preview for MAX AI.
 */
export function MaxAIDemo() {
  const [persona, setPersona] = useState(PERSONAS[0]);
  const [searchOn, setSearchOn] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(STARTER);

  const send = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const reply = buildReply(trimmed, persona, searchOn);
    setMessages((prev) => [
      ...prev.slice(-6),
      { role: 'user', text: trimmed },
      { role: 'ai', persona: persona.name, text: reply },
    ]);
    setInput('');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {PERSONAS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPersona(p)}
              className={`rounded-xl px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
                persona.id === p.id
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50'
                  : 'border border-line bg-surface text-muted hover:text-ink'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setSearchOn((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
            searchOn
              ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
              : 'border-line bg-surface text-muted'
          }`}
        >
          <Globe className="h-3 w-3" />
          Search {searchOn ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="h-44 overflow-y-auto rounded-2xl border border-line bg-[#060908] p-3 space-y-2.5">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
              m.role === 'user'
                ? 'ml-auto bg-emerald-600/25 border border-emerald-400/35 text-emerald-100'
                : 'bg-surface-elevated border border-line text-muted'
            }`}
          >
            {m.role === 'ai' ? (
              <span className="mb-0.5 flex items-center gap-1 font-mono text-[9.5px] uppercase text-amber-400">
                <Sparkles className="h-2.5 w-2.5" />
                {m.persona}
              </span>
            ) : null}
            {m.text}
          </motion.div>
        ))}
      </div>

      <form onSubmit={send} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Flask, ML, or Python..."
          className="flex-1 rounded-xl border border-line bg-surface-elevated px-3 py-2 text-xs text-ink placeholder:text-subtle focus:border-accent-emerald focus:outline-none"
        />
        <button type="submit" className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold">
          <Send className="h-3.5 w-3.5" />
          Send
        </button>
      </form>
    </div>
  );
}
