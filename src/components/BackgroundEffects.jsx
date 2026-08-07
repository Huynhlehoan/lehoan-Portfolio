/**
 * BackgroundEffects — v2
 * Visibly animated background:
 *  - Aurora-style gradient mesh that slowly rotates/shifts
 *  - 3 large drifting orbs (properly opaque, less blur)
 *  - Floating sparkle particles (larger, actually visible)
 */

const ORBS = [
  {
    id: 'o1',
    style: {
      width: 700,
      height: 700,
      left: '-15%',
      top: '-20%',
      background: 'radial-gradient(circle, rgba(255,122,89,0.22) 0%, transparent 70%)',
      animation: 'orb-drift-1 20s ease-in-out infinite',
      filter: 'blur(40px)',
    },
  },
  {
    id: 'o2',
    style: {
      width: 600,
      height: 600,
      right: '-10%',
      top: '10%',
      background: 'radial-gradient(circle, rgba(52,211,153,0.18) 0%, transparent 70%)',
      animation: 'orb-drift-2 26s ease-in-out 4s infinite',
      filter: 'blur(50px)',
    },
  },
  {
    id: 'o3',
    style: {
      width: 500,
      height: 500,
      left: '30%',
      bottom: '5%',
      background: 'radial-gradient(circle, rgba(255,122,89,0.15) 0%, transparent 70%)',
      animation: 'orb-drift-3 30s ease-in-out 8s infinite',
      filter: 'blur(45px)',
    },
  },
];

// Sparkle particles — visible dots that float up
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${4 + i * 5.4}%`,
  delay: `${(i * 0.9).toFixed(1)}s`,
  duration: `${6 + (i % 5) * 1.8}s`,
  size: i % 4 === 0 ? 4 : i % 3 === 0 ? 3 : 2.5,
  opacity: i % 2 === 0 ? 0.55 : 0.4,
}));

export default function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      {/* ── Aurora mesh base ──────────────────────────────────────────
          A soft rotating conic gradient that gives the page an alive feel */}
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.07]"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 50%, #ff7a59 0deg, #34d399 90deg, #263258 180deg, #ff7a59 360deg)',
          animation: 'aurora-spin 40s linear infinite',
          filter: 'blur(60px)',
          transform: 'scale(1.5)',
        }}
      />

      {/* ── Gradient orbs ─────────────────────────────────────────── */}
      {ORBS.map((orb) => (
        <div
          key={orb.id}
          className="absolute rounded-full"
          style={{ ...orb.style, willChange: 'transform' }}
        />
      ))}

      {/* ── Floating sparkle particles ────────────────────────────── */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            bottom: '-6px',
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0
              ? `rgba(52,211,153,${p.opacity})`
              : `rgba(255,122,89,${p.opacity})`,
            animation: `particle-rise ${p.duration} ease-in-out ${p.delay} infinite`,
            willChange: 'transform, opacity',
            boxShadow: p.id % 3 === 0
              ? `0 0 6px 2px rgba(52,211,153,0.4)`
              : `0 0 6px 2px rgba(255,122,89,0.35)`,
          }}
        />
      ))}

      {/* ── Subtle noise grain overlay ────────────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.018] dark:opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px 180px',
        }}
      />
    </div>
  );
}
