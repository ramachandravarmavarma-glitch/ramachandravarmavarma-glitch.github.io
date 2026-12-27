import { useState } from 'react';
import { ScanFace } from 'lucide-react';

const INITIAL = [
  { id: 'S-101', name: 'Student A', present: true },
  { id: 'S-102', name: 'Student B', present: false },
  { id: 'S-103', name: 'Student C', present: false },
  { id: 'S-104', name: 'Student D', present: true },
];

/**
 * Simulated attendance session check-in preview for Smart Attendance System.
 */
export function SmartAttendanceDemo() {
  const [rows, setRows] = useState(INITIAL);
  const [scanning, setScanning] = useState(false);

  const presentCount = rows.filter((r) => r.present).length;
  const pct = Math.round((presentCount / rows.length) * 100);

  const simulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      setRows((prev) => {
        const nextIdx = prev.findIndex((r) => !r.present);
        if (nextIdx === -1) return prev;
        return prev.map((r, i) => (i === nextIdx ? { ...r, present: true } : r));
      });
      setScanning(false);
    }, 450);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={simulateScan}
          disabled={scanning || presentCount === rows.length}
          className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold disabled:opacity-50"
        >
          <ScanFace className="h-3.5 w-3.5" />
          {scanning ? 'Matching Embedding...' : presentCount === rows.length ? 'All Present' : 'Simulate Face Match'}
        </button>
        <button
          type="button"
          onClick={() => setRows(INITIAL)}
          className="btn-ghost rounded-xl px-3 py-1.5 text-xs"
        >
          Reset
        </button>
        <span className="font-mono text-xs text-emerald-400">
          Attendance: {presentCount}/{rows.length} ({pct}%)
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {rows.map((r) => (
          <div key={r.id} className="flex items-center justify-between rounded-xl border border-line bg-surface-elevated px-3.5 py-2.5 text-xs">
            <span className="font-mono text-ink">{r.id} · {r.name}</span>
            <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${r.present ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35' : 'bg-amber-500/10 text-amber-300 border border-amber-400/35'}`}>
              {r.present ? 'Present' : 'Absent'}
            </span>
          </div>
        ))}
      </div>
      <p className="font-mono text-[10.5px] text-subtle">
        Simulated panel only — live webcam MediaPipe recognition runs in the Flask repo (no biometric photos uploaded).
      </p>
    </div>
  );
}
