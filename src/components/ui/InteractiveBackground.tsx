'use client';

import { useEffect, useRef } from 'react';

interface Pt {
  x: number;
  y: number;
  vx: number;
  vy: number;
  seed: number;
}

type ForceId = 'repel' | 'attract' | 'swirl' | 'zoomIn' | 'zoomOut' | 'gravity' | 'turbulence';
type ShapeId = 'mesh' | 'triangles' | 'web' | 'constellation';
type GlyphId = 'dot' | 'ring' | 'square' | 'diamond';

const TAU = Math.PI * 2;
const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

const FORCES: readonly ForceId[] = [
  'repel',
  'attract',
  'swirl',
  'zoomIn',
  'zoomOut',
  'gravity',
  'turbulence',
];
const SHAPES: readonly ShapeId[] = ['mesh', 'triangles', 'web', 'constellation'];
const GLYPHS: readonly GlyphId[] = ['dot', 'ring', 'square', 'diamond'];

const OPPOSITE: Partial<Record<ForceId, ForceId>> = {
  repel: 'attract',
  attract: 'repel',
  zoomIn: 'zoomOut',
  zoomOut: 'zoomIn',
};

const SHAPE_PARAMS: Record<
  ShapeId,
  { connect: number; lineA: number; fill: boolean; twinkle: boolean }
> = {
  mesh: { connect: 124, lineA: 0.16, fill: false, twinkle: false },
  triangles: { connect: 124, lineA: 0.13, fill: true, twinkle: false },
  web: { connect: 88, lineA: 0.24, fill: false, twinkle: false },
  constellation: { connect: 66, lineA: 0.1, fill: false, twinkle: true },
};

/**
 * Living particle field behind the page. Point density scales with the viewport
 * (with a sensible floor), and on every page load a random combination of a
 * shape style, a node glyph, and one or two cursor "force" effects is chosen —
 * so the motion feels fresh every visit. Colors track the active accent theme.
 */
export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let points: Pt[] = [];
    let mouseR = 180;
    const mouse = { x: -9999, y: -9999 };

    // ---- randomized "personality" for this load -----------------------------
    const shape: ShapeId = pick(SHAPES);
    const glyph: GlyphId = pick(GLYPHS);
    const forces: ForceId[] = [];
    const primary = pick(FORCES);
    forces.push(primary);
    if (Math.random() < 0.45) {
      const candidates = FORCES.filter(
        (f) => f !== primary && OPPOSITE[primary] !== f && OPPOSITE[f] !== primary,
      );
      if (candidates.length) forces.push(pick(candidates));
    }
    const sp = SHAPE_PARAMS[shape];
    const forceK = forces.length > 1 ? 0.78 : 1;

    // ---- theme-aware accent color (space-separated RGB channels) -------------
    let accent: [number, number, number] = [52, 211, 153];
    const readAccent = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-light')
        .trim();
      const parts = raw
        .split(/[\s,]+/)
        .map(Number)
        .filter((n) => !Number.isNaN(n));
      if (parts.length >= 3) accent = [parts[0], parts[1], parts[2]];
    };
    readAccent();
    const rgba = (a: number) => `rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, ${a})`;
    const litRgba = (a: number) => {
      const r = Math.round(accent[0] + (255 - accent[0]) * 0.5);
      const g = Math.round(accent[1] + (255 - accent[1]) * 0.5);
      const b = Math.round(accent[2] + (255 - accent[2]) * 0.5);
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    };

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // More points relative to screen size, with a min floor and a perf cap.
      const count = Math.min(220, Math.max(72, Math.floor((width * height) / 11000)));
      mouseR = Math.max(150, Math.min(280, Math.min(width, height) * 0.2));

      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        seed: Math.random() * TAU,
      }));
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onTheme = () => readAccent();

    init();
    window.addEventListener('resize', init);
    window.addEventListener('themechange', onTheme);
    if (!reduce) {
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseout', onLeave);
    }

    const applyForces = (p: Pt, dx: number, dy: number, d: number, t: number) => {
      const f = (1 - d / mouseR) * forceK;
      for (const force of forces) {
        switch (force) {
          case 'repel':
            p.x += (dx / d) * f * 2.2;
            p.y += (dy / d) * f * 2.2;
            break;
          case 'attract':
            if (d > 8) {
              p.x -= (dx / d) * f * 1.5;
              p.y -= (dy / d) * f * 1.5;
            }
            break;
          case 'swirl':
            p.x += (-dy / d) * f * 2.1;
            p.y += (dx / d) * f * 2.1;
            break;
          case 'zoomOut':
            p.x += dx * f * 0.045;
            p.y += dy * f * 0.045;
            break;
          case 'zoomIn':
            if (d > 8) {
              p.x -= dx * f * 0.04;
              p.y -= dy * f * 0.04;
            }
            break;
          case 'gravity':
            if (d > 8) {
              const g = f * f * 3.2;
              p.x -= (dx / d) * g;
              p.y -= (dy / d) * g;
            }
            break;
          case 'turbulence':
            p.x += Math.sin(t * 0.002 + p.y * 0.02 + p.seed) * f * 1.7;
            p.y += Math.cos(t * 0.002 + p.x * 0.02 + p.seed) * f * 1.7;
            break;
        }
      }
    };

    const drawGlyph = (x: number, y: number, lit: boolean, alpha: number, t: number) => {
      const color = lit ? litRgba(Math.min(1, alpha + 0.4)) : rgba(alpha);
      const s = lit ? 2.3 : 1.5;
      switch (glyph) {
        case 'dot':
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, s, 0, TAU);
          ctx.fill();
          break;
        case 'ring':
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, y, s + 0.7, 0, TAU);
          ctx.stroke();
          break;
        case 'square':
        case 'diamond': {
          const ang = glyph === 'diamond' ? Math.PI / 4 : t * 0.0007 + x * 0.01 + y * 0.01;
          const half = (lit ? 2.4 : 1.8) * 0.5;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(ang);
          ctx.fillStyle = color;
          ctx.fillRect(-half * 2, -half * 2, half * 4, half * 4);
          ctx.restore();
          break;
        }
      }
    };

    let raf = 0;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!reduce) {
        for (const p of points) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x <= 0 || p.x >= width) p.vx *= -1;
          if (p.y <= 0 || p.y >= height) p.vy *= -1;
          p.x = Math.max(0, Math.min(width, p.x));
          p.y = Math.max(0, Math.min(height, p.y));

          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < mouseR && d > 0.01) applyForces(p, dx, dy, d, t);
        }
      }

      // connections + triangle fills
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        const near: { p: Pt; d: number }[] = [];

        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < sp.connect) {
            near.push({ p: b, d: dist });
            if (shape === 'web') continue; // weblike: draw only the closest strands
            const alpha = (1 - dist / sp.connect) * sp.lineA;
            ctx.strokeStyle = rgba(alpha);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (shape === 'web' && near.length) {
          near.sort((m, n) => m.d - n.d);
          for (const strand of near.slice(0, 3)) {
            const alpha = (1 - strand.d / sp.connect) * sp.lineA;
            ctx.strokeStyle = rgba(alpha);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(strand.p.x, strand.p.y);
            ctx.stroke();
          }
        }

        if (sp.fill && near.length >= 2) {
          near.sort((m, n) => m.d - n.d);
          const b = near[0].p;
          const c = near[1].p;
          ctx.fillStyle = rgba(0.022);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.lineTo(c.x, c.y);
          ctx.closePath();
          ctx.fill();
        }
      }

      // nodes
      for (const a of points) {
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        const lit = md < mouseR;
        let alpha = lit ? 0.85 : 0.45;
        if (sp.twinkle && !lit) alpha = 0.3 + 0.25 * (0.5 + 0.5 * Math.sin(t * 0.003 + a.seed));
        drawGlyph(a.x, a.y, lit, alpha, t);
      }
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', init);
      window.removeEventListener('themechange', onTheme);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
