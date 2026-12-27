import { useState } from 'react';
import { ShieldAlert, ShieldCheck, Terminal } from 'lucide-react';

const SAMPLES = [
  { cmd: 'check CPU and RAM usage', risk: 'LOW', action: 'Reads psutil vitals safely — runs immediately.' },
  { cmd: 'open Notepad and type meeting notes', risk: 'MEDIUM', action: 'Opens app & types via PyAutoGUI — logged to SQLite.' },
  { cmd: 'delete temporary folder on Desktop', risk: 'HIGH', action: 'Blocked pending explicit CONFIRM / CANCEL safety modal.' },
];

/**
 * Interactive risk-classification preview for VICTUS AI desktop automation.
 */
export function VictusAIDemo() {
  const [text, setText] = useState(SAMPLES[2].cmd);

  const classify = (cmd) => {
    const l = cmd.toLowerCase();
    if (/delete|remove|shutdown|restart|kill|format/.test(l)) {
      return { risk: 'HIGH', action: 'Requires explicit CONFIRM modal before execution. Emergency stop: Ctrl+Alt+S.' };
    }
    if (/open|type|click|write|move|launch/.test(l)) {
      return { risk: 'MEDIUM', action: 'Executes via PyAutoGUI/pywin32 and logs timestamped audit entry in SQLite.' };
    }
    return { risk: 'LOW', action: 'Read-only system query — safe to run immediately offline.' };
  };

  const res = classify(text);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {SAMPLES.map((s) => (
          <button
            key={s.risk}
            type="button"
            onClick={() => setText(s.cmd)}
            className="rounded-xl border border-line bg-surface px-2.5 py-1 font-mono text-[10.5px] text-muted hover:text-ink"
          >
            {s.risk} sample
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-line bg-[#060908] px-3 py-2.5">
        <Terminal className="h-4 w-4 text-emerald-400 shrink-0" />
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full bg-transparent font-mono text-xs text-ink focus:outline-none"
        />
      </div>

      <div className="rounded-2xl border border-line bg-surface p-4 flex items-start gap-3">
        {res.risk === 'HIGH' ? (
          <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
        ) : (
          <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
        )}
        <div className="space-y-1 text-xs">
          <p className="font-mono font-bold text-ink">
            Risk Level:{' '}
            <span className={res.risk === 'HIGH' ? 'text-amber-400' : res.risk === 'MEDIUM' ? 'text-teal-300' : 'text-emerald-400'}>
              {res.risk}
            </span>
          </p>
          <p className="text-muted">{res.action}</p>
          <p className="font-mono text-[10px] text-subtle">UI preview — Windows PySide6 + OCR engine runs locally from the repo.</p>
        </div>
      </div>
    </div>
  );
}
