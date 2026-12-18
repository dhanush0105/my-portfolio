import { useRef, useState } from 'react';

/**
 * Interactive card wrapper providing subtle 3D micro-tilt and cursor-tracking warm radial sheen.
 */
export default function InteractiveSurface({ children, className = '', as: Component = 'div' }) {
  const containerRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState({});
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (event) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = containerRef.current;
    if (!el || prefersReducedMotion) return;

    const rect = el.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * 3.2;
    const rotateX = (0.5 - relY) * 3.2;

    setTransformStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
    });
    setSpotlight({
      x: relX * 100,
      y: relY * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTransformStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
    });
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <Component
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={transformStyle}
      className={`surface-card relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        aria-hidden="true"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(184, 80, 43, 0.085), transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </Component>
  );
}
