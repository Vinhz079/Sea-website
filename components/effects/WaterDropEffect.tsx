'use client';

import React, { useEffect, useRef } from 'react';

interface Drop {
  id: string;
  x: number;
  y: number;
  createdAt: number;
}

// Easing functions for smoother animations
const easeOutCubic = (t: number): number => {
  return 1 - Math.pow(1 - t, 3);
};

const easeOutQuad = (t: number): number => {
  return 1 - (1 - t) * (1 - t);
};

const easeInOutQuad = (t: number): number => {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
};

export default function WaterDropEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropsRef = useRef<Drop[]>([]);
  const lastDropTimeRef = useRef(0);
  const animationFrameRef = useRef<number>();
  const DROP_THROTTLE = 30; // Reduced throttle for smoother drop creation (ms)

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { 
      alpha: true,
      desynchronized: true // Better performance
    });
    if (!ctx) return;

    // Enable anti-aliasing for smoother rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Set canvas size with device pixel ratio for crisp rendering
    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      ctx.scale(dpr, dpr);
    };

    setCanvasSize();

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      
      // Throttle drop creation with smoother timing
      if (now - lastDropTimeRef.current > DROP_THROTTLE) {
        const newDrop: Drop = {
          id: `${now}-${Math.random()}`,
          x: e.clientX,
          y: e.clientY,
          createdAt: now,
        };
        
        dropsRef.current.push(newDrop);
        lastDropTimeRef.current = now;
      }
    };

    const handleResize = () => {
      setCanvasSize();
    };

    // Smooth animation loop with frame timing
    let lastTime = performance.now();
    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width / (window.devicePixelRatio || 1), canvas.height / (window.devicePixelRatio || 1));
      
      // Update and draw drops
      dropsRef.current = dropsRef.current.filter((drop) => {
        const age = currentTime - drop.createdAt;
        const duration = 1000; // Increased duration for smoother animation (ms)
        const progress = Math.min(age / duration, 1);
        
        if (progress >= 1) return false;
        
        // Draw drop with ripple effect using eased progress
        drawWaterDrop(ctx, drop.x, drop.y, progress);
        return true;
      });
      
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const drawWaterDrop = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      progress: number
    ) => {
      // Apply easing to progress for smoother motion
      const easedProgress = easeOutCubic(progress);
      const rippleProgress = easeOutQuad(progress);
      
      // Main drop - shrinks and fades with smooth easing
      const mainDropRadius = 10 * (1 - easedProgress * 0.6);
      const mainDropOpacity = easeOutQuad(1 - progress);
      
      // Draw main drop with gradient for depth
      ctx.save();
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, mainDropRadius);
      gradient.addColorStop(0, `rgba(100, 180, 255, ${mainDropOpacity * 0.9})`);
      gradient.addColorStop(0.5, `rgba(100, 180, 255, ${mainDropOpacity * 0.6})`);
      gradient.addColorStop(1, `rgba(100, 180, 255, ${mainDropOpacity * 0.3})`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, mainDropRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      
      // Increased ripple circles (4 instead of 3) with smoother expansion
      for (let i = 0; i < 4; i++) {
        const rippleDelay = i * 0.15; // Staggered start times
        const rippleProgressAdjusted = Math.max(0, Math.min(1, (rippleProgress - rippleDelay) / (1 - rippleDelay)));
        
        if (rippleProgressAdjusted <= 0) continue;
        
        const rippleRadius = (8 + i * 12) * rippleProgressAdjusted;
        const rippleOpacity = easeOutQuad(1 - rippleProgressAdjusted) * (1 - i / 4) * 0.5;
        
        ctx.save();
        ctx.strokeStyle = `rgba(100, 180, 255, ${rippleOpacity})`;
        ctx.lineWidth = 2.5 - i * 0.3; // Thinner outer ripples
        ctx.beginPath();
        ctx.arc(x, y, rippleRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      
      // More falling particles (8 instead of 5) with smoother motion
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const distance = 25 * easedProgress;
        const gravity = 20 * easeInOutQuad(progress); // Smooth gravity fall
        const px = x + Math.cos(angle) * distance;
        const py = y + Math.sin(angle) * distance + gravity;
        const particleOpacity = easeOutQuad(Math.max(0, 1 - progress * 1.2));
        const particleSize = 2.5 * (1 - easedProgress * 0.7);
        
        ctx.save();
        ctx.fillStyle = `rgba(100, 180, 255, ${particleOpacity * 0.6})`;
        ctx.beginPath();
        ctx.arc(px, py, particleSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
