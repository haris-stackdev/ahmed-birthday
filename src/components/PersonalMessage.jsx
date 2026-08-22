import React from 'react';
import { motion } from 'framer-motion';

export default function PersonalMessage({ lines }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9 }}
        className="relative max-w-2xl w-full rounded-3xl border border-amber-50/10 bg-white/[0.04] backdrop-blur-xl p-8 md:p-14 shadow-2xl overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-1/2 -left-1/4 w-2/3 h-[180%] bg-gradient-to-br from-white/5 via-transparent to-transparent rotate-12" />

        <p className="text-xs tracking-[0.35em] uppercase text-amber-glow/80 font-sans mb-6">
          A Little Message For You
        </p>

        <div className="space-y-4">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.8, delay: i * 0.22 }}
              className="text-lg md:text-xl leading-relaxed text-amber-50/85 font-serif"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: lines.length * 0.22 + 0.2 }}
          className="mt-8 text-amber-glow italic text-lg"
        >
          Happy Birthday! 🎂❤️
        </motion.p>
      </motion.div>
    </section>
  );
}
