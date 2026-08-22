import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia(
      '(hover: none), (pointer: coarse)'
    ).matches;
    if (isTouch) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
      }
    };
    window.addEventListener('mousemove', onMove);

    function animate() {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(animate);
    }
    animate();

    const interactive = document.querySelectorAll(
      'a, button, [data-cursor-hover]'
    );
    const onEnter = () => ringRef.current?.classList.add('scale-150', 'border-amber-glow/60');
    const onLeave = () => ringRef.current?.classList.remove('scale-150', 'border-amber-glow/60');
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <div className="custom-cursor">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[8000] w-1.5 h-1.5 rounded-full bg-amber-glow pointer-events-none"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[8000] w-9 h-9 rounded-full border border-amber-glow/30 pointer-events-none transition-all duration-300"
      />
    </div>
  );
}
