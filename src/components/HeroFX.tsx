'use client';

// Small client-side effects for the hero. The server HTML already shows the final
// text and numbers, so search engines and visitors with reduced motion see everything.
import { useEffect, useRef, useState, type ReactNode } from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Types each word, pauses, deletes it, then moves to the next one.
export function Typer({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduced()) return;
    let wi = 0, ci = words[0].length, del = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = words[wi];
      if (!del && ci < w.length) { ci++; timer = setTimeout(tick, 70); }
      else if (!del) { del = true; timer = setTimeout(tick, 1600); }
      else if (ci > 0) { ci--; timer = setTimeout(tick, 35); }
      else { del = false; wi = (wi + 1) % words.length; timer = setTimeout(tick, 300); }
      setText(words[wi].slice(0, ci));
    };
    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, [words]);
  return <span className="typer grad-text" aria-label={words.join(', ')}>{text}</span>;
}

// Counts a number up from 0 when the page loads. Non-numbers (like "IEEE") stay as they are.
export function CountUp({ value, className }: { value: string; className?: string }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!/^\d+(\.\d+)?$/.test(value) || reduced()) return;
    const n = parseFloat(value);
    const dec = (value.split('.')[1] || '').length;
    let raf = 0;
    let start: number | undefined;
    const step = (t: number) => {
      start ??= t;
      const k = Math.min(1, (t - start) / 1300);
      setShown((n * (1 - (1 - k) ** 3)).toFixed(dec));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    setShown((0).toFixed(dec));
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className={className}>{shown}</span>;
}

// Tilts the photo in 3D towards the mouse.
export function Tilt({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !window.matchMedia('(pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', `${-y * 18}deg`);
      el.style.setProperty('--ry', `${x * 18}deg`);
    };
    const leave = () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}

// Drifting dots joined by faint lines; they move away from the mouse.
// Pauses when the hero is off screen or the tab is hidden, to save battery.
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || reduced()) return;
    const cx = cv.getContext('2d');
    const host = cv.parentElement;
    if (!cx || !host) return;
    type Pt = { x: number; y: number; vx: number; vy: number };
    let W = 0, H = 0, pts: Pt[] = [], raf = 0, visible = true, mx = -999, my = -999;
    const color = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().split(/\s+/).join(',');
    let rgb = color();
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = host.clientWidth; H = host.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, (W * H) / 16000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
      rgb = color();
    };
    const draw = () => {
      cx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const d = Math.hypot(p.x - mx, p.y - my);
        if (d < 110 && d > 0) { p.x += (p.x - mx) / d; p.y += (p.y - my) / d; }
        cx.fillStyle = `rgba(${rgb},.55)`;
        cx.beginPath(); cx.arc(p.x, p.y, 1.5, 0, 7); cx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) { cx.strokeStyle = `rgba(${rgb},${(1 - d / 120) * 0.22})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
      raf = visible && !document.hidden ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); });
    const ro = new ResizeObserver(size);
    const theme = new MutationObserver(() => { rgb = color(); });
    size(); io.observe(host); ro.observe(host);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    host.addEventListener('pointermove', move);
    document.addEventListener('visibilitychange', wake);
    wake();
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); theme.disconnect();
      host.removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', wake);
    };
  }, []);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
