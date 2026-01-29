import { useMemo } from 'react';

export default function BackgroundAnimation() {
  // Generate petals with random properties - memoized to prevent regeneration
  const petals = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 8,
      size: ['petal-small', 'petal', 'petal-large'][Math.floor(Math.random() * 3)],
      opacity: 0.5 + Math.random() * 0.4,
      reverse: Math.random() > 0.5,
    })), []
  );

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base lavender blue to pink gradient */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #e6e6fa 0%, #dcd0ff 30%, #f0e6fa 60%, #ffe4ec 100%)' }}
      />

      {/* Subtle pink orb */}
      <div
        className="absolute -top-[20%] -right-[20%] w-[70vw] h-[70vw] rounded-full opacity-[0.25] blur-[120px] animate-float"
        style={{ background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)' }}
      />

      {/* Subtle lavender orb */}
      <div
        className="absolute -bottom-[20%] -left-[20%] w-[60vw] h-[60vw] rounded-full opacity-[0.2] blur-[100px] animate-float-slow"
        style={{ background: 'radial-gradient(circle, #8b7cf6 0%, transparent 70%)' }}
      />

      {/* Falling petals */}
      {petals.map((petal) => (
        <div
          key={petal.id}
          className={petal.size}
          style={{
            left: `${petal.left}%`,
            opacity: petal.opacity,
            animation: `${petal.reverse ? 'fall-reverse' : 'fall'} ${petal.duration}s linear ${petal.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
