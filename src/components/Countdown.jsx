import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function getTimeLeft(target) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
    diff,
  };
}

export default function Countdown({ target, onComplete }) {
  const [time, setTime] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const id = setInterval(() => {
      const t = getTimeLeft(target);
      setTime(t);
      if (t.diff === 0 && onComplete) onComplete();
    }, 1000);
    return () => clearInterval(id);
  }, [target, onComplete]);

  const cells = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.mins },
    { label: 'Seconds', value: time.secs },
  ];

  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center px-6 py-24">
      <p className="text-xs tracking-[0.35em] uppercase text-amber-glow/80 font-sans mb-4">
        The Celebration Has Begun
      </p>
      <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-12 text-center">
        Counting down with you
      </h2>

      <div className="flex flex-wrap gap-4 justify-center">
        {cells.map((c) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-[90px] rounded-2xl border border-amber-50/10 bg-white/[0.04] backdrop-blur-lg px-6 py-5 text-center"
          >
            <div className="text-3xl md:text-4xl font-serif text-amber-glow tabular-nums">
              {String(c.value).padStart(2, '0')}
            </div>
            <div className="mt-1 text-[10px] tracking-[0.2em] uppercase text-zinc-500 font-sans">
              {c.label}
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-6 max-w-md text-center text-xs text-zinc-600 font-sans">
        Set to Ahmed's next birthday — edit{' '}
        <code className="text-zinc-400">birthdayData.birthday</code> to update it.
      </p>
    </section>
  );
}
