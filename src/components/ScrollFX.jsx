'use client';

// Page-wide scroll effects: a thin progress bar at the top, a back-to-top button,
// and sections that fade in as they reach the screen. Content is never hidden
// unless this script runs, and nothing animates for reduced motion.
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

export default function ScrollFX() {
  const bar = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const k = max > 0 ? h.scrollTop / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${k})`;
      setShowTop(h.scrollTop > 700);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    let io;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && 'IntersectionObserver' in window) {
      const els = document.querySelectorAll('main section:not(#top)');
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.9) el.classList.add('reveal');
      });
      io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }), { rootMargin: '0px 0px -12% 0px' });
      els.forEach((el) => io.observe(el));
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-bar" aria-hidden="true"><span ref={bar} /></div>
      <a href="#top" aria-label="Back to top" className={`to-top icon-btn ${showTop ? 'is-on' : ''}`} tabIndex={showTop ? 0 : -1}>
        <Icon name="arrowUp" className="h-[18px] w-[18px]" />
      </a>
    </>
  );
}
