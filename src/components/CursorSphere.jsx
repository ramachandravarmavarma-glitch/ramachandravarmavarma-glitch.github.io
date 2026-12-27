import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const COLORS = ['#10b981', '#34d399', '#2dd4bf', '#f59e0b', '#fbbf24', '#fb923c', '#a78bfa', '#f43f5e', '#38bdf8'];

/**
 * 3D-projected rotating globe composed of glowing colorful cursor arrowheads
 * (inspired by the Contact section finale in the reference video).
 */
export function CursorSphere({ caption = 'OPEN TO COLLABORATE · INDIA' }) {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const N = 38;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const points = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        color: COLORS[i % COLORS.length],
        tilt: (i % 7) * 0.45,
      };
    });

    let raf = null;
    let angle = 0;

    const drawArrow = (x, y, scale, alpha, color, rot) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;
      ctx.shadowColor = color;
      ctx.shadowBlur = 14;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.lineTo(7, 7);
      ctx.lineTo(0, 3.5);
      ctx.lineTo(-7, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.36;
      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const cosX = Math.cos(0.32);
      const sinX = Math.sin(0.32);

      const projected = points
        .map((p) => {
          const rx = p.x * cosY - p.z * sinY;
          const rz = p.x * sinY + p.z * cosY;
          const ry = p.y * cosX - rz * sinX;
          const fz = p.y * sinX + rz * cosX;
          const depth = (fz + 1.4) / 2.4;
          return {
            sx: w / 2 + rx * R,
            sy: h / 2 + ry * R,
            z: fz,
            scale: 0.55 + depth * 0.85,
            alpha: 0.25 + depth * 0.75,
            color: p.color,
            rot: angle * 0.6 + p.tilt,
          };
        })
        .sort((a, b) => a.z - b.z);

      projected.forEach((p) => drawArrow(p.sx, p.sy, p.scale, p.alpha, p.color, p.rot));

      if (!reducedMotion) {
        angle += 0.0085;
        raf = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <div className="flex flex-col items-center justify-center">
      <canvas
        ref={canvasRef}
        width={320}
        height={300}
        aria-label="Rotating sphere of colorful cursor icons"
        className="w-64 sm:w-72 h-auto"
      />
      <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.26em] text-subtle text-center">
        {caption}
      </p>
    </div>
  );
}
