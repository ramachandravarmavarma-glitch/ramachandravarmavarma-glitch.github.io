import { useEffect, useRef, useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

/**
 * Interactive simulated SOC restricted-zone Canvas HUD preview for Smart Surveillance System.
 */
export function SurveillanceDemo() {
  const canvasRef = useRef(null);
  const [zoneActive, setZoneActive] = useState(true);
  const [breaches, setBreaches] = useState(0);
  const [lastAlert, setLastAlert] = useState('Monitoring perimeter...');
  const stateRef = useRef({ insidePrev: false, count: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    let raf = null;

    const targets = [
      { x: 60, y: 75, vx: 1.05, vy: 0.45, id: 'T-01' },
      { x: 340, y: 120, vx: -0.82, vy: -0.58, id: 'T-02' },
      { x: 180, y: 160, vx: 0.65, vy: -0.75, id: 'T-03' },
    ];
    const zone = { x: 155, y: 45, w: 170, h: 100 };

    const loop = () => {
      ctx.clearRect(0, 0, 480, 190);
      // Grid lines
      ctx.strokeStyle = 'rgba(16,185,129,0.12)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < 480; gx += 32) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 190); ctx.stroke();
      }
      for (let gy = 0; gy < 190; gy += 32) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(480, gy); ctx.stroke();
      }

      let anyInside = false;
      targets.forEach((t) => {
        t.x += t.vx;
        t.y += t.vy;
        if (t.x < 16 || t.x > 464) t.vx *= -1;
        if (t.y < 16 || t.y > 174) t.vy *= -1;
        const inZone = zoneActive && t.x > zone.x && t.x < zone.x + zone.w && t.y > zone.y && t.y < zone.y + zone.h;
        if (inZone) anyInside = true;

        ctx.strokeStyle = inZone ? '#f97316' : '#f43f5e';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(t.x - 14, t.y - 14, 28, 28);
        ctx.fillStyle = inZone ? '#fb923c' : '#fb7185';
        ctx.beginPath();
        ctx.arc(t.x, t.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '10px IBM Plex Mono, monospace';
        ctx.fillText(t.id, t.x - 13, t.y - 18);
      });

      if (zoneActive) {
        ctx.strokeStyle = anyInside ? '#f97316' : '#fda4af';
        ctx.fillStyle = anyInside ? 'rgba(245,158,11,0.14)' : 'rgba(45,212,191,0.08)';
        ctx.setLineDash([6, 4]);
        ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
        ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);
        ctx.setLineDash([]);
        ctx.fillStyle = anyInside ? '#fb923c' : '#fecdd3';
        ctx.font = '10px IBM Plex Mono, monospace';
        ctx.fillText(anyInside ? 'RESTRICTED · BREACH' : 'RESTRICTED ZONE', zone.x + 8, zone.y + 15);
      }

      if (anyInside && !stateRef.current.insidePrev) {
        stateRef.current.count += 1;
        setBreaches(stateRef.current.count);
        setLastAlert(`Zone violation logged (#${stateRef.current.count}) at ${new Date().toLocaleTimeString()}`);
      }
      stateRef.current.insidePrev = anyInside;

      raf = window.requestAnimationFrame(loop);
    };

    raf = window.requestAnimationFrame(loop);
    return () => { if (raf) window.cancelAnimationFrame(raf); };
  }, [zoneActive]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={() => setZoneActive((z) => !z)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs transition-colors ${
            zoneActive
              ? 'border-orange-400/50 bg-orange-500/15 text-orange-300'
              : 'border-line bg-surface text-muted'
          }`}
        >
          {zoneActive ? <ShieldAlert className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
          Zone Rule: {zoneActive ? 'Armed' : 'Paused'}
        </button>
        <span className="font-mono text-[11px] text-muted">
          Simulated Events: <strong className="text-orange-400">{breaches}</strong>
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-[#0c0709]">
        <canvas ref={canvasRef} width={480} height={190} className="block w-full h-44" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-subtle">
        <span>{lastAlert}</span>
        <span>UI simulation · YOLOv8 runs in Flask repo</span>
      </div>
    </div>
  );
}
