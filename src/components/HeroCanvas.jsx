import { useEffect, useRef } from 'react';

export default function HeroCanvas({ isDark }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(isDark);

  useEffect(() => {
    themeRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const container = canvas.parentElement;
    if (!container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 540;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.5,
      y: height * 0.45,
      targetX: width * 0.5,
      targetY: height * 0.45,
      active: false,
      strength: 0,
    };

    const trail = [];
    const ripples = [];
    let animationId = null;

    const resize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 540;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMobile = width < 640;
    const blobRadius = isMobile ? Math.max(190, width * 0.58) : 340;

    const auroraBlobs = [
      {
        bx: 0.2,
        by: 0.28,
        rx: 0.16,
        ry: 0.14,
        speed: 0.55,
        phase: 0,
        radius: blobRadius,
        light: 'rgba(16, 185, 129, 0.24)',
        dark: 'rgba(16, 185, 129, 0.24)',
      },
      {
        bx: 0.78,
        by: 0.26,
        rx: 0.16,
        ry: 0.14,
        speed: 0.45,
        phase: 2.1,
        radius: blobRadius * 1.04,
        light: 'rgba(245, 158, 11, 0.22)',
        dark: 'rgba(245, 158, 11, 0.18)',
      },
      {
        bx: 0.5,
        by: 0.72,
        rx: 0.2,
        ry: 0.12,
        speed: 0.4,
        phase: 4.2,
        radius: blobRadius * 1.06,
        light: 'rgba(14, 165, 233, 0.20)',
        dark: 'rgba(56, 189, 248, 0.20)',
      },
    ];

    const shapeCount = isMobile ? 20 : 30;
    const shapes = Array.from({ length: shapeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (isMobile ? 3.5 : 4) + Math.random() * (isMobile ? 8 : 11),
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(0.28 + Math.random() * 0.45),
      phase: Math.random() * Math.PI * 2,
      kind: idx % 3,
      tint: idx % 3,
      alpha: 0.28 + Math.random() * 0.26,
    }));

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.targetX = x;
        pointer.targetY = y;
        pointer.active = true;

        if (trail.length < 24) {
          trail.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8 - 0.3,
            r: 2.5 + Math.random() * 3.5,
            life: 1,
            tint: trail.length % 2,
          });
        }
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || x > rect.width || y < 0 || y > rect.height) return;
      pointer.targetX = x;
      pointer.targetY = y;
      pointer.active = true;
      ripples.push({ x, y, radius: 6, maxRadius: isMobile ? 160 : 210, alpha: 0.65 });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    let time = 0;

    const render = () => {
      time += 0.016;
      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.1;

      ctx.clearRect(0, 0, width, height);
      const dark = themeRef.current;

      const offsetX = pointer.strength * ((pointer.x / width - 0.5) * 56);
      const offsetY = pointer.strength * ((pointer.y / height - 0.5) * 40);

      for (let i = 0; i < auroraBlobs.length; i += 1) {
        const b = auroraBlobs[i];
        const cx =
          (b.bx + Math.sin(time * b.speed + b.phase) * b.rx) * width +
          offsetX * (i % 2 === 0 ? 1 : -0.8);
        const cy =
          (b.by + Math.cos(time * b.speed * 0.85 + b.phase) * b.ry) * height +
          offsetY * (i % 2 === 0 ? 0.8 : -1);

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, b.radius);
        grad.addColorStop(0, dark ? b.dark : b.light);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, b.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pointer.strength > 0.02) {
        const auraRadius = isMobile ? 160 : 220;
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          auraRadius
        );
        aura.addColorStop(
          0,
          `rgba(16, 185, 129, ${(pointer.strength * (dark ? 0.22 : 0.18)).toFixed(3)})`
        );
        aura.addColorStop(
          0.55,
          `rgba(245, 158, 11, ${(pointer.strength * (dark ? 0.1 : 0.08)).toFixed(3)})`
        );
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, auraRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      const palette = dark
        ? ['52, 211, 153', '251, 191, 36', '56, 189, 248']
        : ['5, 150, 105', '217, 119, 6', '2, 132, 199'];

      for (let i = 0; i < shapes.length; i += 1) {
        const s = shapes[i];
        s.x += s.vx + Math.sin(time * 0.9 + s.phase) * 0.24;
        s.y += s.vy;
        s.phase += 0.02;

        if (s.y < -24) {
          s.y = height + 24;
          s.x = Math.random() * width;
        }
        if (s.x < -24) s.x = width + 24;
        if (s.x > width + 24) s.x = -24;

        let boost = 0;
        if (pointer.strength > 0.02) {
          const dx = s.x - pointer.x;
          const dy = s.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const interactRadius = isMobile ? 130 : 175;
          if (dist < interactRadius && dist > 1) {
            boost = (1 - dist / interactRadius) * pointer.strength;
            s.x += (dx / dist) * boost * 1.6;
            s.y += (dy / dist) * boost * 1.6;
          }
        }

        const rgb = palette[s.tint];
        const radius = s.r * (1 + boost * 0.55);
        const alpha = Math.min(0.85, s.alpha + boost * 0.42);

        if (s.kind === 1) {
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.4 + boost * 0.8;
          ctx.beginPath();
          ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          const orbGrad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, radius);
          orbGrad.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
          orbGrad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = orbGrad;
          ctx.beginPath();
          ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const t = trail[i];
        t.x += t.vx;
        t.y += t.vy;
        t.life -= 0.028;
        if (t.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        const rgb = palette[t.tint];
        ctx.fillStyle = `rgba(${rgb}, ${(t.life * 0.55).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.r * t.life, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.radius += 4.5;
        rp.alpha *= 0.95;
        if (rp.radius > rp.maxRadius || rp.alpha < 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${palette[0]}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      animationId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
