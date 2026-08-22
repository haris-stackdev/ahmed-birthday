import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function Cake() {
  const [lit, setLit] = useState(false);
  const [wish, setWish] = useState('');
  const [smoke, setSmoke] = useState(false);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    };

    if (!lit) {
      setLit(true);
      setWish('Make a wish… ✨');
      confetti({
        particleCount: 30,
        spread: 60,
        startVelocity: 18,
        origin,
        colors: ['#e8c98a', '#fdf8ee'],
        scalar: 0.7,
      });
    } else {
      setLit(false);
      setSmoke(true);
      setWish('May your wish come true. ❤️');
      confetti({
        particleCount: 120,
        spread: 90,
        origin,
        colors: ['#e8c98a', '#fdf8ee', '#71717a'],
      });
      setTimeout(() => setSmoke(false), 1400);
    }
  };

  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs tracking-[0.35em] uppercase text-amber-glow/80 font-sans mb-10">
        Make A Wish
      </p>

      <motion.div
        onClick={handleClick}
        data-cursor-hover
        whileHover={{ scale: 1.03 }}
        className="relative cursor-pointer select-none"
      >
        {[38, 50, 62].map((left, i) => (
          <AnimatePresence key={i}>
            {lit && (
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: [1, 1.15, 1],
                  rotate: [-2, 3, -2],
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{
                  scale: { duration: 1.1, repeat: Infinity },
                  rotate: { duration: 1.1, repeat: Infinity },
                }}
                className="absolute -top-3 text-2xl"
                style={{ left: `${left}%`, transform: 'translateX(-50%)' }}
              >
                🔥
              </motion.span>
            )}
          </AnimatePresence>
        ))}

        <AnimatePresence>
          {smoke && (
            <motion.span
              initial={{ opacity: 0.8, y: 0, scale: 1 }}
              animate={{ opacity: 0, y: -60, scale: 1.6 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              className="absolute -top-2 left-1/2 -translate-x-1/2 text-2xl"
            >
              💨
            </motion.span>
          )}
        </AnimatePresence>

        <span className="text-7xl md:text-8xl">🎂</span>
      </motion.div>

      <AnimatePresence mode="wait">
        {wish && (
          <motion.p
            key={wish}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-8 text-xl italic text-amber-glow"
          >
            {wish}
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
