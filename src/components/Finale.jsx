import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

function celebrate() {
  const duration = 1800;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0 },
      colors: ['#e8c98a', '#fdf8ee', '#71717a'],
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1 },
      colors: ['#e8c98a', '#fdf8ee', '#71717a'],
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();

  confetti({
    particleCount: 100,
    spread: 100,
    origin: { y: 0.4 },
    colors: ['#e8c98a', '#fdf8ee', '#71717a'],
  });
}

export default function Finale({ name, subMessage }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,201,138,0.08),transparent_70%)]" />

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-xs tracking-[0.35em] uppercase text-amber-glow/80 font-sans mb-6"
      >
        One Last Thing
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="text-4xl md:text-6xl font-light tracking-wide mb-6 leading-tight"
      >
        HAPPY BIRTHDAY,
        <br />
        {name.toUpperCase()}! 🎂❤️
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="text-lg italic text-zinc-400 mb-10"
      >
        {subMessage}
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={celebrate}
        data-cursor-hover
        className="px-9 py-4 rounded-full border border-amber-glow/40 text-sm tracking-[0.15em] uppercase font-sans hover:border-transparent hover:bg-gradient-to-r hover:from-amber-glow/80 hover:to-zinc-500/60 transition-colors duration-500"
      >
        Celebrate Again 🎉
      </motion.button>
    </section>
  );
}
