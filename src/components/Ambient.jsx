import { useEffect } from 'react';
import { reducedMotion } from '../hooks.js';

// Fixed, very quiet page backdrop (teal / orange veils + silk lines).
// Scroll writes a few bounded CSS variables, so the layers drift slowly and never leave the screen.
export default function Ambient() {
  useEffect(() => {
    if (reducedMotion()) return;
    const root = document.documentElement;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = scrollY;
      root.style.setProperty('--sy', y.toFixed(0));
      root.style.setProperty('--p1', (Math.sin(y / 1100) * 70).toFixed(1));
      root.style.setProperty('--p2', (Math.cos(y / 1500) * 90).toFixed(1));
      root.style.setProperty('--p3', (Math.sin(y / 1900 + 1) * 60).toFixed(1));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="amb" aria-hidden="true">
      <div className="amb__l amb__l--a"><i /></div>
      <div className="amb__l amb__l--b"><i /></div>
      <div className="amb__l amb__l--c"><i /></div>
      <svg className="amb__silk" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g fill="none" strokeLinecap="round">
          <path d="M-40 640C180 520 330 760 560 640S900 360 1120 470 1380 640 1500 560" />
          <path d="M-40 700C200 600 380 820 620 700S940 440 1160 540 1400 700 1500 630" />
          <path d="M240 -40C300 160 180 300 330 460S520 700 470 940" />
          <path d="M1000 -40C940 140 1090 280 960 440S830 720 900 940" />
        </g>
      </svg>
    </div>
  );
}
