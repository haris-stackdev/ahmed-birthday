import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function GiftBox({ message }) {
  const [open, setOpen] = useState(false);

  const handleOpen = (e) => {
    if (open) return;
    setOpen(true);
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 140,
      spread: 90,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ['#e8c98a', '#fdf8ee', '#71717a', '#27272a'],
    });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-24">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8 }}
        className="text-xs tracking-[0.35em] uppercase text-amber-glow/80 font-sans mb-4"
      >
        A Little Surprise
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-3xl md:text-4xl font-light tracking-wide mb-14"
      >
        I have something for you&hellip;
      </motion.h2>

      <motion.div
        onClick={handleOpen}
        data-cursor-hover
        whileHover={{ y: -6 }}
        className="relative w-44 h-44 cursor-pointer"
        style={{ perspective: 700 }}
      >
        <motion.div
          className="absolute -left-2 -right-2 top-0 h-12 rounded-md bg-gradient-to-br from-zinc-300 to-zinc-600 shadow-lg z-30"
          animate={open ? { y: -110, rotate: -22, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 0.84, 0.44, 1] }}
        />
        <div className="absolute left-1/2 -translate-x-1/2 top-9 w-5 h-full bg-amber-glow z-20" />
        <div className="absolute -left-2 -right-2 top-8 h-5 bg-amber-glow z-40" />
        <div className="absolute inset-x-0 top-11 bottom-0 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-900 shadow-2xl" />

        <AnimatePresence>
          {open && (
            <motion.div
              className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-white"
              initial={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              animate={{ opacity: 0, scale: 60 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 max-w-xl text-xl md:text-2xl italic text-amber-50/90 font-serif text-glow"
          >
            &ldquo;{message}&rdquo;
          </motion.p>
        )}
      </AnimatePresence>

      {!open && (
        <p className="mt-6 text-[11px] tracking-[0.2em] uppercase text-zinc-500 font-sans">
          Tap the gift to open it
        </p>
      )}
    </section>
  );
}
