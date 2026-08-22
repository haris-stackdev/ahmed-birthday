import React from 'react';
import { motion } from 'framer-motion';

export default function StorySection({ items }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center px-6 py-24">
      <p className="text-xs tracking-[0.35em] uppercase text-amber-glow/80 font-sans mb-14">
        A Few Moments Worth Remembering
      </p>

      <div className="relative w-full max-w-2xl">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-amber-glow via-zinc-500 to-transparent opacity-40" />

        {items.map((item, i) => {
          const isEven = i % 2 === 1;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: isEven ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
              className={`relative mb-14 pl-16 md:pl-0 md:w-1/2 text-left ${
                isEven ? 'md:ml-auto md:pl-10' : 'md:pr-10 md:text-right'
              }`}
            >
              <span
                className={`absolute top-1 w-2.5 h-2.5 rounded-full bg-amber-glow shadow-[0_0_0_5px_rgba(232,201,138,0.15)] left-[19px] ${
                  isEven ? 'md:-left-[6px]' : 'md:-right-[6px] md:left-auto'
                }`}
              />
              <h3 className="text-2xl font-serif mb-1 text-amber-50">
                {item.title} {item.emoji}
              </h3>
              <p className="italic text-zinc-400">{item.text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
