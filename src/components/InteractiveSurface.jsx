import { useRef, useState } from 'react';

/**
 * Interactive card wrapper providing a crisp cursor-tracking warm radial sheen without 3D tilt blur.
 */
export default function InteractiveSurface({ children, className = '', as: Component = 'div' }) {
  const containerRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (event) => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = ((event.clientX - rect.left) / rect.width) * 100;
    const relY = ((event.clientY - rect.top) / rect.height) * 100;

    setSpotlight({
      x: relX,
      y: relY,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <Component
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`surface-card relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        aria-hidden="true"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(184, 80, 43, 0.075), transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </Component>
  );
}
