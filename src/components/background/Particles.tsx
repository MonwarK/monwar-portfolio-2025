"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { Particle } from "@/types/Particle";

const LINK_DISTANCE = 120;
const MOUSE_RADIUS = 150;

/**
 * Canvas-based particle field. Everything runs inside a single
 * requestAnimationFrame loop — no React re-renders per frame.
 */
export default function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const glowX = useSpring(mouseX, { stiffness: 80, damping: 20, mass: 0.6 });
  const glowY = useSpring(mouseY, { stiffness: 80, damping: 20, mass: 0.6 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let last = performance.now();
    const mouse = { x: -1000, y: -1000 };

    const createParticles = () => {
      const count = Math.round(
        Math.min(60, Math.max(25, (width * height) / 25000))
      );
      particles = Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 2,
        speedX: (Math.random() - 0.5) * 20, // px per second
        speedY: (Math.random() - 0.5) * 20,
        opacity: Math.random() * 0.4 + 0.3,
        offsetX: 0,
        offsetY: 0,
        scale: 1,
        alpha: 0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const step = (dt: number) => {
      for (const p of particles) {
        p.x += p.speedX * dt;
        p.y += p.speedY * dt;

        if (p.x <= 0 || p.x >= width) {
          p.speedX *= -1;
          p.x = Math.min(Math.max(p.x, 0), width);
        }
        if (p.y <= 0 || p.y >= height) {
          p.speedY *= -1;
          p.y = Math.min(Math.max(p.y, 0), height);
        }

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const near = Math.hypot(dx, dy) < MOUSE_RADIUS;

        // Ease toward targets (frame-rate independent)
        const k = 1 - Math.pow(0.001, dt);
        p.offsetX += ((near ? dx * 0.15 : 0) - p.offsetX) * k;
        p.offsetY += ((near ? dy * 0.15 : 0) - p.offsetY) * k;
        p.scale += ((near ? 2 : 1) - p.scale) * k;
        const targetAlpha = near ? 0.85 : p.opacity;
        p.alpha += (targetAlpha - p.alpha) * Math.min(1, k * 0.5);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Connection lines
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const ax = a.x + a.offsetX;
        const ay = a.y + a.offsetY;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const bx = b.x + b.offsetX;
          const by = b.y + b.offsetY;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < LINK_DISTANCE) {
            const alpha = (1 - d / LINK_DISTANCE) * 0.12;
            ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Particles
      for (const p of particles) {
        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        ctx.beginPath();
        ctx.arc(
          p.x + p.offsetX,
          p.y + p.offsetY,
          (p.size * p.scale) / 2,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      step(dt);
      draw();
      frame = requestAnimationFrame(loop);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    resize();

    if (reduceMotion) {
      particles.forEach((p) => (p.alpha = p.opacity));
      draw();
    } else {
      frame = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [reduceMotion, mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none" aria-hidden>
      {/* Grid pattern, faded toward the edges */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 85%)",
        }}
      />

      <motion.canvas
        ref={canvasRef}
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />

      {/* Mouse glow — trails the cursor on a soft spring */}
      <motion.div
        className="absolute -left-48 -top-48 w-96 h-96 rounded-full"
        style={{
          x: glowX,
          y: glowY,
          background:
            "radial-gradient(circle, rgba(150, 150, 150, 0.15) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
