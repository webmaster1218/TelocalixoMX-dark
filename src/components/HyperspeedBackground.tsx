'use client';

import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;
  color: string;
}

const HyperspeedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width: number, height: number;
    const numStars = 2000;
    const speed = 25;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      if (canvas) {
        canvas.width = width;
        canvas.height = height;
      }
    }

    resize();
    window.addEventListener('resize', resize);

    // Create stars using the interface
    function createStar(initial = false): Star {
      const star: Star = {
        x: (Math.random() - 0.5) * width * 3,
        y: (Math.random() - 0.5) * height * 3,
        z: initial ? Math.random() * 2000 : 2000,
        color: ''
      };

      const isLeft = star.x < 0;
      if (isLeft) {
        star.color = Math.random() > 0.3 ? '#ff8e5e' : '#ff6b35';
      } else {
        star.color = Math.random() > 0.3 ? '#3b82f6' : '#06b6d4';
      }

      return star;
    }

    function updateStar(star: Star) {
      star.z -= speed;
      if (star.z <= 1) {
        Object.assign(star, createStar());
      }
    }

    function drawStar(star: Star) {
      if (!ctx) return;

      const cx = width / 2;
      const cy = height / 2;

      const scale = 600 / star.z;
      const x2d = star.x * scale + cx;
      const y2d = star.y * scale + cy;

      const streakLength = 35;
      const scalePrev = 600 / (star.z + streakLength);
      const x2dPrev = star.x * scalePrev + cx;
      const y2dPrev = star.y * scalePrev + cy;

      if (x2d >= 0 && x2d <= width && y2d >= 0 && y2d <= height) {
        ctx.beginPath();
        ctx.moveTo(x2dPrev, y2dPrev);
        ctx.lineTo(x2d, y2d);

        ctx.strokeStyle = star.color;
        ctx.lineWidth = (1.5 * scale) * 0.8;
        ctx.lineCap = 'round';

        const alpha = Math.min(1, (2000 - star.z) / 800);
        ctx.globalAlpha = alpha * 0.8;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    // Initialize stars
    for (let i = 0; i < numStars; i++) {
      starsRef.current.push(createStar(true));
    }

    function animate() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      starsRef.current.forEach(star => {
        updateStar(star);
        drawStar(star);
      });
      requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] z-10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_90%)] z-10"></div>
    </div>
  );
};

export default HyperspeedBackground;