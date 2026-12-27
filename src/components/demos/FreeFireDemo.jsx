import { useEffect, useRef, useState } from 'react';

/**
 * Mini 2D radar preview of the shrinking battle-royale zone & bots from FreeFire 3D Prototype.
 */
export function FreeFireDemo() {
  const ref = useRef(null);
  const [radius, setRadius] = useState(86);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    let raf = null;
    const bots = [
      { x: 180, y: 70, vx: 0.7, vy: 0.5 },
      { x: 260, y: 120, vx: -0.6, vy: 0.6 },
      { x: 140, y: 135, vx: 0.5, vy: -0.65 },
    ];
    const loop = () => {
      ctx.clearRect(0, 0, 420, 180);
      ctx.strokeStyle = 'rgba(16,185,129,0.12)';
      for (let x = 0; x <= 420; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 180); ctx.stroke(); }
      for (let y = 0; y <= 180; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(420, y); ctx.stroke(); }

      // Shrinking safe zone ring
      ctx.strokeStyle = '#10b981';
      ctx.fillStyle = 'rgba(16,185,129,0.08)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(210, 90, radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Player center marker
      ctx.fillStyle = '#34d399';
      ctx.beginPath(); ctx.arc(210, 90, 5, 0, Math.PI * 2); ctx.fill();

      bots.forEach((b) => {
        b.x += b.vx; b.y += b.vy;
        const d = Math.hypot(b.x - 210, b.y - 90);
        if (d > radius - 6) {
          b.vx += (210 - b.x) * 0.015;
          b.vy += (90 - b.y) * 0.015;
        }
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.arc(b.x, b.y, 4, 0, Math.PI * 2); ctx.fill();
      });
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => { if (raf) window.cancelAnimationFrame(raf); };
  }, [radius]);

  return (
    <div className="space-y-3">
      <label className="flex items-center justify-between gap-4 text-xs text-muted">
        <span className="font-mono">Safe-Zone Radius: <strong className="text-ink">{radius}m</strong></span>
        <input type="range" min={26} max={88} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-48 accent-emerald-400" />
      </label>
      <div className="overflow-hidden rounded-2xl border border-line bg-[#060a09]">
        <canvas ref={ref} width={420} height={180} className="block w-full h-44" />
      </div>
      <p className="font-mono text-[10.5px] text-subtle">
        2D radar preview of zone.js &amp; bot.js steering — full Three.js 3D scene runs in the Vite repo.
      </p>
    </div>
  );
}
