'use client';

// Page-wide scroll effects: a thin progress bar at the top and a back-to-top button.
// Section and card reveals are done with Motion (see motion.tsx).
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

export default function ScrollFX() {
  const bar = useRef<HTMLSpanElement>(null);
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

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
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
