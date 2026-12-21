import { useEffect, useRef } from 'react';
import { still } from './ui';

/**
 * The water that fills half the hero. Its edge moves gently, swells near the pointer
 * and, as you scroll, runs across the whole screen. Sideways on desktop, upwards on phones.
 */
export function Tide({ rest = 0.5, phoneRest = 0.5 }: { rest?: number; phoneRest?: number }) {
  const svg = useRef<SVGSVGElement>(null);
  const a = useRef<SVGPathElement>(null), b = useRef<SVGPathElement>(null);
  useEffect(() => {
    const el = svg.current!, host = el.parentElement!;
    const calm = still();
    let w = 0, h = 0, tall = false, raf = 0, on = true, px = 0, to = 0, swell = 0, aim = 0;
    const t0 = performance.now();
    let low = phoneRest;
    const size = () => { w = host.clientWidth; h = host.clientHeight; tall = w < 900; const d = host.querySelector('.doctor'); if (tall && d) low = (d.getBoundingClientRect().bottom - host.getBoundingClientRect().top - 24) / h; el.setAttribute('viewBox', `0 0 ${w} ${h}`); };
    const line = (t: number, edge: number, k: number) => {
      const len = tall ? w : h, n = Math.ceil(len / 9), pts: string[] = [];
      for (let i = 0; i <= n; i++) {
        const u = (i / n) * len;
        const near = Math.exp(-(((u - px) / 110) ** 2)) * swell;
        const o = Math.sin(u / 105 + t * 0.7 + k) * 15 + Math.sin(u / 47 - t * 0.5 + k * 2) * 5 - near * 26;
        pts.push(tall ? `${u.toFixed(1)} ${(edge + o * 0.7).toFixed(1)}` : `${(edge + o).toFixed(1)} ${u.toFixed(1)}`);
      }
      return `M${pts.join('L')}L${w} ${h}L${tall ? 0 : w} ${tall ? h : 0}Z`;
    };
    const draw = (now: number) => {
      const t = calm ? 0 : (now - t0) / 1000;
      const inn = calm ? 1 : 1 - Math.pow(1 - Math.min(1, t / 1.5), 4);
      const r = tall ? low : rest;
      const out = calm ? 0 : Math.min(1, Math.max(0, scrollY / (h * 0.85)));
      swell += (aim - swell) * 0.05; px += (to - px) * 0.07; // flows to the pointer, never jumps
      const full = tall ? h : w;
      const edge = full * (1.08 - (1.08 - r) * inn - out * out * (r + 0.1));
      b.current?.setAttribute('d', line(t, edge - 26, 0.5));
      a.current?.setAttribute('d', line(t, edge, 0));
      if (!calm && on) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => { const q = host.getBoundingClientRect(); to = tall ? e.clientX - q.left : e.clientY - q.top; if (swell < 0.02) px = to; aim = 1; };
    const leave = () => { aim = 0; };
    const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
    const ro = new ResizeObserver(() => { size(); go(); });
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) go(); });
    size(); ro.observe(host); io.observe(host);
    host.addEventListener('pointermove', move, { passive: true }); host.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); };
  }, [rest, phoneRest]);
  return <svg ref={svg} className="tide" preserveAspectRatio="none" aria-hidden="true"><path ref={b} className="t2" /><path ref={a} className="t1" /></svg>;
}
