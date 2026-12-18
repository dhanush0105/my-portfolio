import { useEffect, useRef } from 'react';

/**
 * Full-page interactive canvas rendering drifting technical particles and particle-to-particle lines.
 * Moving the cursor illuminates and reveals additional particle-to-particle neighbor connections
 * in that area without pulling particles or converging lines onto the cursor itself.
 */
export default function TechnicalNetworkCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
      zoneRadius: 185,
    };

    const createParticles = () => {
      const area = width * height;
      const count = Math.min(72, Math.max(30, Math.floor(area / 20000)));
      const kinds = ['dot', 'square', 'cross'];

      return Array.from({ length: count }, (_, idx) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.16 + Math.random() * 0.24;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.45 + Math.random() * 1.15,
          kind: kinds[idx % kinds.length],
          accent: idx % 5 === 0 ? 'terracotta' : idx % 7 === 0 ? 'sage' : 'ink',
          glow: 0,
        };
      });
    };

    let particles = createParticles();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles();
    };

    resize();

    const handlePointerMove = (event) => {
      if (!pointer.active) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      }
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const drawNode = (p) => {
      const alpha = 0.26 + p.glow * 0.48;

      if (p.accent === 'terracotta' || p.glow > 0.25) {
        ctx.strokeStyle = `rgba(184, 80, 43, ${alpha})`;
        ctx.fillStyle = `rgba(184, 80, 43, ${alpha})`;
      } else if (p.accent === 'sage') {
        ctx.strokeStyle = `rgba(38, 83, 76, ${alpha})`;
        ctx.fillStyle = `rgba(38, 83, 76, ${alpha})`;
      } else {
        ctx.strokeStyle = `rgba(31, 27, 24, ${alpha * 0.72})`;
        ctx.fillStyle = `rgba(31, 27, 24, ${alpha * 0.72})`;
      }

      if (p.kind === 'square') {
        const s = p.size * 1.4;
        ctx.lineWidth = 0.85;
        ctx.strokeRect(p.x - s / 2, p.y - s / 2, s, s);
      } else if (p.kind === 'cross') {
        const c = p.size * 1.25;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(p.x - c, p.y);
        ctx.lineTo(p.x + c, p.y);
        ctx.moveTo(p.x, p.y - c);
        ctx.lineTo(p.x, p.y + c);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.22;
        pointer.y += (pointer.targetY - pointer.y) * 0.22;
      }

      const baseLinkDist = width < 640 ? 105 : 130;
      const activeLinkDist = width < 640 ? 145 : 185;

      // Update free-drifting positions and smooth cursor-zone glow factor
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;
        }

        let targetGlow = 0;
        if (pointer.active) {
          const dist = Math.hypot(pointer.x - p.x, pointer.y - p.y);
          if (dist < pointer.zoneRadius) {
            targetGlow = 1 - dist / pointer.zoneRadius;
          }
        }
        p.glow += (targetGlow - p.glow) * 0.14;
      }

      // Draw only particle-to-particle connections (zero lines converging to cursor)
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const pairGlow = Math.min(a.glow, b.glow);
          const maxDist = baseLinkDist + pairGlow * (activeLinkDist - baseLinkDist);
          const dist = Math.hypot(a.x - b.x, a.y - b.y);

          if (dist < maxDist) {
            const ratio = 1 - dist / maxDist;
            if (pairGlow > 0.08) {
              const isAccentPair = a.accent === 'terracotta' || b.accent === 'terracotta';
              ctx.strokeStyle = isAccentPair
                ? `rgba(184, 80, 43, ${ratio * (0.14 + pairGlow * 0.34)})`
                : `rgba(38, 83, 76, ${ratio * (0.12 + pairGlow * 0.32)})`;
              ctx.lineWidth = 0.75 + pairGlow * 0.45;
            } else {
              ctx.strokeStyle = `rgba(31, 27, 24, ${ratio * 0.095})`;
              ctx.lineWidth = 0.7;
            }

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw geometric nodes
      for (let i = 0; i < particles.length; i += 1) {
        drawNode(particles[i]);
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
