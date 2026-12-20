import React, { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  isCrystal: boolean;
  rotation: number;
  rotationSpeed: number;
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = 0;

    const setupCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupCanvasSize();

    // Scale flake count gently with viewport width so mobile stays airy and desktop feels snowy
    const getTargetCount = () => (width < 640 ? 42 : width < 1024 ? 65 : 90);

    const createFlake = (randomY = false): Flake => {
      const isCrystal = Math.random() < 0.24;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20 - Math.random() * 40,
        radius: isCrystal ? 4.5 + Math.random() * 4.5 : 1.6 + Math.random() * 3.0,
        speedY: isCrystal ? 0.45 + Math.random() * 0.55 : 0.6 + Math.random() * 1.1,
        speedX: (Math.random() - 0.5) * 0.25,
        swayAmp: 0.35 + Math.random() * 0.65,
        swayFreq: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        opacity: isCrystal ? 0.5 + Math.random() * 0.35 : 0.4 + Math.random() * 0.45,
        isCrystal,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.012,
      };
    };

    let flakes: Flake[] = Array.from({ length: getTargetCount() }, () => createFlake(true));

    const handleResize = () => {
      setupCanvasSize();
      const target = getTargetCount();
      if (flakes.length < target) {
        flakes = flakes.concat(
          Array.from({ length: target - flakes.length }, () => createFlake(true))
        );
      } else if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      }
    };

    window.addEventListener('resize', handleResize);

    const drawCrystal = (flake: Flake) => {
      ctx.save();
      ctx.translate(flake.x, flake.y);
      ctx.rotate(flake.rotation);

      const r = flake.radius;

      // Subtle sky-blue outline keeps crystals legible over white sections too
      ctx.lineCap = 'round';
      ctx.strokeStyle = `rgba(0, 158, 227, ${flake.opacity * 0.38})`;
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((Math.PI / 3) * i);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(-r * 0.28, -r * 0.78);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(r * 0.28, -r * 0.78);
        ctx.stroke();
        ctx.restore();
      }

      // Crisp frosted white core
      ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, flake.opacity + 0.15)})`;
      ctx.lineWidth = 1.15;
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((Math.PI / 3) * i);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(-r * 0.28, -r * 0.78);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(r * 0.28, -r * 0.78);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    };

    const drawFlurry = (flake: Flake) => {
      // Soft frosted circle with subtle icy blue rim for visibility on both dark & light backgrounds
      const grad = ctx.createRadialGradient(
        flake.x,
        flake.y,
        0,
        flake.x,
        flake.y,
        flake.radius * 1.4
      );
      grad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, flake.opacity + 0.1)})`);
      grad.addColorStop(0.55, `rgba(219, 242, 255, ${flake.opacity * 0.85})`);
      grad.addColorStop(1, `rgba(0, 158, 227, 0)`);

      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius * 1.4, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Delicate ice-blue hairline so small flakes softly pop on pure white backgrounds
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius * 0.85, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 158, 227, ${flake.opacity * 0.22})`;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    };

    let tick = 0;

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        if (flake.isCrystal) {
          drawCrystal(flake);
        } else {
          drawFlurry(flake);
        }
      }
    };

    const animate = () => {
      if (prefersReducedMotion) {
        renderStatic();
        return;
      }

      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        flake.y += flake.speedY;
        flake.x += flake.speedX + Math.sin(tick * flake.swayFreq + flake.phase) * flake.swayAmp;
        flake.rotation += flake.rotationSpeed;

        if (flake.y > height + 20) {
          flakes[i] = createFlake(false);
        } else if (flake.x > width + 20) {
          flake.x = -20;
        } else if (flake.x < -20) {
          flake.x = width + 20;
        }

        if (flake.isCrystal) {
          drawCrystal(flake);
        } else {
          drawFlurry(flake);
        }
      }

      animationFrameId = window.requestAnimationFrame(animate);
    };

    if (prefersReducedMotion) {
      renderStatic();
    } else {
      animationFrameId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}
