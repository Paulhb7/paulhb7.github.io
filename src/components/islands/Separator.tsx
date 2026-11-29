import Orb from '../rb/Orb';
import Threads from '../rb/Threads';
import LightRays from '../rb/LightRays';
import Galaxy from '../rb/Galaxy';

type Kind = 'orb' | 'threads' | 'rays' | 'galaxy';

const fade = {
  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)',
  maskImage: 'linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)',
};

export default function Separator({ kind }: { kind: Kind }) {
  if (kind === 'orb') {
    return (
      <div className="relative mx-auto h-[min(70vh,620px)] w-full max-w-4xl" style={fade} aria-hidden="true">
        <Orb colors={['#8b5cf6', '#7dd3fc', '#1e1b4b']} backgroundColor="#05050a" size={0.9} glow={1.1} hoverIntensity={0.6} followCursor />
      </div>
    );
  }
  if (kind === 'threads') {
    return (
      <div className="relative h-[min(42vh,380px)] w-full" style={fade} aria-hidden="true">
        <Threads color="#a78bfa" accentColor="#7dd3fc" amplitude={1.2} distance={0.2} lineCount={36} enableMouseInteraction />
      </div>
    );
  }
  if (kind === 'galaxy') {
    return (
      <div className="relative h-[min(60vh,520px)] w-full" style={fade} aria-hidden="true">
        <Galaxy
          transparent
          density={1.6}
          glowIntensity={0.6}
          saturation={0.8}
          hueShift={220}
          twinkleIntensity={0.6}
          rotationSpeed={0.1}
          starSpeed={0.6}
          mouseInteraction
          mouseRepulsion
          repulsionStrength={2}
          dpr={1}
        />
      </div>
    );
  }
  return (
    <div className="relative h-[min(60vh,520px)] w-full" style={fade} aria-hidden="true">
      <LightRays raysOrigin="top-center" raysColor="#c4b5fd" raysSpeed={0.8} lightSpread={0.9} rayLength={1.6} fadeDistance={1} followMouse mouseInfluence={0.08} />
    </div>
  );
}
