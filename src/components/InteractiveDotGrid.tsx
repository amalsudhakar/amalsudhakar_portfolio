import React, { useEffect, useRef } from 'react';

/**
 * InteractiveDotGrid
 * A calm, high-performance background dot grid for the homepage.
 * - Entire homepage displays the cohesive, static warm dot grid.
 * - Cursor reactivity is strictly scoped to the Hero section with a gentle,
 *   ambient response (smaller radius, minimal enlargement, soft opacity).
 * - Lower sections (Selected Work, Experience, Education, Footer) remain purely static.
 * - Zero CPU overhead when idle or when mouse is outside the hero.
 */
export const InteractiveDotGrid: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check motion preference and touch device
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    let animationFrameId: number | null = null;
    let isRunning = false;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Refined, subtle grid configuration
    const SPACING = 32; // Distance between dots in px
    const BASE_RADIUS = 1.15; // Base dot radius
    const MAX_GROWTH = 0.65; // Very restrained enlargement (max 1.8px)
    const INFLUENCE_RADIUS = 85; // Localized, compact radius around cursor
    const BASE_ALPHA = 0.30; // Calm, non-competing base opacity

    // Cursor tracking with smooth lerp
    let mouseX = -9999;
    let mouseY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let isMouseInHero = false;
    let idleFrames = 0;

    const getHeroBottom = () => {
      const heroEl = document.getElementById('hero-section');
      if (heroEl) {
        return heroEl.getBoundingClientRect().bottom;
      }
      return 600; // Fallback estimate
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      drawStatic();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = `rgba(182, 174, 158, ${BASE_ALPHA})`;

      for (let x = SPACING; x < width; x += SPACING) {
        for (let y = SPACING; y < height; y += SPACING) {
          ctx.beginPath();
          ctx.arc(x, y, BASE_RADIUS, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const render = () => {
      if (prefersReducedMotion || isTouchDevice) {
        drawStatic();
        return;
      }

      // Smooth cursor interpolation
      const dx = mouseX - smoothX;
      const dy = mouseY - smoothY;
      smoothX += dx * 0.12;
      smoothY += dy * 0.12;

      ctx.clearRect(0, 0, width, height);

      const influenceSq = INFLUENCE_RADIUS * INFLUENCE_RADIUS;
      const heroBottom = getHeroBottom();
      let hasActiveDots = false;

      for (let x = SPACING; x < width; x += SPACING) {
        for (let y = SPACING; y < height; y += SPACING) {
          let radius = BASE_RADIUS;
          let alpha = BASE_ALPHA;
          let r = 182, g = 174, b = 158; // Base warm paper dot color

          // Only react if dot is within the hero section and cursor is near
          if (y <= heroBottom && (isMouseInHero || Math.abs(smoothX - mouseX) > 0.5)) {
            const distSq = (x - smoothX) * (x - smoothX) + (y - smoothY) * (y - smoothY);
            if (distSq < influenceSq) {
              hasActiveDots = true;
              const dist = Math.sqrt(distSq);
              const factor = 1 - dist / INFLUENCE_RADIUS;
              const ease = factor * factor; // Smooth quadratic decay

              // Subtle, ambient growth and soft opacity boost (max ~0.50)
              radius = BASE_RADIUS + MAX_GROWTH * ease;
              alpha = BASE_ALPHA + 0.20 * ease;

              // Gentle ambient warm terracotta hue shift
              r = Math.round(182 + (198 - 182) * ease);
              g = Math.round(174 + (125 - 174) * ease);
              b = Math.round(158 + (95 - 158) * ease);
            }
          }

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Check if animation has fully settled
      const isSettled =
        Math.abs(smoothX - mouseX) < 0.2 &&
        Math.abs(smoothY - mouseY) < 0.2 &&
        (!isMouseInHero || !hasActiveDots);

      if (isSettled) {
        idleFrames++;
        if (idleFrames > 25) {
          isRunning = false;
          if (animationFrameId) cancelAnimationFrame(animationFrameId);
          return;
        }
      } else {
        idleFrames = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const startAnimation = () => {
      idleFrames = 0;
      if (!isRunning) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion || isTouchDevice) return;

      const heroBottom = getHeroBottom();

      // Only activate cursor reactivity while inside the hero section
      if (e.clientY <= heroBottom && e.clientY >= 0) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isMouseInHero = true;
        startAnimation();
      } else {
        // Cursor is in lower sections (Selected Work, Experience, Education, Footer)
        if (isMouseInHero) {
          isMouseInHero = false;
          mouseX = -9999;
          mouseY = -9999;
          startAnimation(); // Let existing active dots settle back to base
        }
      }
    };

    const handleMouseLeave = () => {
      isMouseInHero = false;
      mouseX = -9999;
      mouseY = -9999;
      startAnimation();
    };

    const handleScroll = () => {
      // If user scrolls past hero while mouse is still, ensure hero reactivity deactivates
      const heroBottom = getHeroBottom();
      if (mouseY > heroBottom && isMouseInHero) {
        isMouseInHero = false;
        mouseX = -9999;
        mouseY = -9999;
        startAnimation();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    resize();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.85 }}
    />
  );
};
