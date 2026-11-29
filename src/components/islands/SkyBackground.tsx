import { useEffect, useRef } from 'react';
import Galaxy from '../rb/Galaxy';

// One fixed WebGL starfield behind the whole page. Full strength at the top,
// dimmed as the visitor scrolls so the rest of the page keeps a faint sky.
export default function SkyBackground({ maxDim = 0.62, minDim = 0 }: { maxDim?: number; minDim?: number }) {
  const veil = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = veil.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.8)));
      el.style.opacity = (minDim + p * (maxDim - minDim)).toFixed(3);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [maxDim, minDim]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <Galaxy
        mouseRepulsion
        mouseInteraction
        density={1.1}
        glowIntensity={0.35}
        saturation={0.55}
        hueShift={250}
        twinkleIntensity={0.4}
        rotationSpeed={0.04}
        starSpeed={0.4}
        transparent={false}
        backgroundColor="#05050a"
        dpr={1}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,5,10,0.35)_65%,rgba(5,5,10,0.8)_100%)]" />
      <div ref={veil} className="absolute inset-0 bg-[#05050a]" style={{ opacity: minDim }} />
    </div>
  );
}
