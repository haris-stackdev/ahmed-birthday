import React, { useEffect, useRef } from 'react';

// A quiet starfield with occasional shooting stars, drifting gently
// toward the cursor. Respects prefers-reduced-motion and thins out
// on small screens to keep things smooth.
export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isMobile = window.innerWidth < 700;

    let W, H, stars, shootingStars, mouseX, mouseY, raf;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    function initStars() {
      const count = isMobile ? 55 : 120;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.3 + 0.3,
        a: Math.random(),
        da: (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? -1 : 1),
      }));
    }

    resize();
    initStars();
    mouseX = W / 2;
    mouseY = H / 2;
    shootingStars = [];

    const onResize = () => {
      resize();
      initStars();
    };
    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove);

    function maybeSpawnShootingStar() {
      if (Math.random() < 0.004 && shootingStars.length < 2) {
        shootingStars.push({
          x: Math.random() * W * 0.6,
          y: Math.random() * H * 0.3,
          vx: 6 + Math.random() * 4,
          vy: 2 + Math.random() * 2,
          life: 1,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      stars.forEach((s) => {
        s.a += s.da;
        if (s.a <= 0 || s.a >= 1) s.da *= -1;
        const px = s.x + (mouseX - W / 2) * 0.01;
        const py = s.y + (mouseY - H / 2) * 0.01;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253,248,238,${Math.max(0, s.a)})`;
        ctx.fill();
      });

      maybeSpawnShootingStar();
      shootingStars.forEach((sh) => {
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * 8, sh.y - sh.vy * 8);
        ctx.strokeStyle = `rgba(232,201,138,${sh.life})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life -= 0.02;
      });
      shootingStars = shootingStars.filter((s) => s.life > 0);

      if (!reduceMotion) raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
