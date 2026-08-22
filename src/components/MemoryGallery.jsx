import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function MemoryGallery({ photos }) {
  const [active, setActive] = useState(null);

  return (
    <section className="relative min-h-screen flex flex-col items-center px-6 py-24">
      <p className="text-xs tracking-[0.35em] uppercase text-amber-glow/80 font-sans mb-4">
        Our Memories
      </p>
      <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-12 text-center">
        Some moments worth keeping
      </h2>

      <div className="w-full max-w-4xl columns-2 md:columns-3 gap-4 [column-fill:_balance]">
        {photos.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}
            onClick={() => setActive(p)}
            data-cursor-hover
            className="mb-4 break-inside-avoid rounded-2xl overflow-hidden relative cursor-pointer border border-amber-50/10 group"
          >
            <img
              src={p.src}
              alt={p.caption}
              loading="lazy"
              className="w-full transition-transform duration-700 ease-out group-hover:scale-110 group-hover:brightness-75"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-zinc-950/90 to-transparent translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <p className="text-sm text-amber-50 font-sans">{p.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[7000] flex flex-col items-center justify-center gap-4 bg-zinc-950/90 backdrop-blur-xl p-6"
          >
            <button
              onClick={() => setActive(null)}
              data-cursor-hover
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-amber-50/15 bg-white/5 flex items-center justify-center"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={active.src}
              alt={active.caption}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[70vh] rounded-2xl shadow-2xl"
            />
            <p className="text-amber-50/80 italic font-serif">{active.caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
