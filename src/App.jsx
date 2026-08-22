import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from './data/birthdayData';
import ParticleField from './components/ParticleField';
import CustomCursor from './components/CustomCursor';
import GiftBox from './components/GiftBox';
import PersonalMessage from './components/PersonalMessage';
import MemoryGallery from './components/MemoryGallery';
import StorySection from './components/StorySection';
import Cake from './components/Cake';
import Finale from './components/Finale';

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    // Simulating the cinematic intro sequence
    const timer = setTimeout(() => setIntroFinished(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-zinc-950 min-h-screen text-amber-50/90 font-serif selection:bg-amber-900 overflow-x-hidden relative">
      <div className="grain-overlay" />

      <AnimatePresence mode="wait">
        {!introFinished ? (
          <motion.div
            key="intro"
            className="h-screen flex flex-col items-center justify-center bg-black relative z-10"
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 1.5 }}
          >
            <motion.h1
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 2, delay: 0.5 }}
              className="text-2xl md:text-4xl tracking-widest text-zinc-400 px-6 text-center"
            >
              {birthdayData.heroLines[0]}
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2, delay: 3.5 }}
              className="mt-8 text-5xl md:text-7xl font-bold tracking-[0.2em] text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            >
              {birthdayData.name}
            </motion.h2>
          </motion.div>
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="relative"
          >
            <ParticleField />
            <CustomCursor />

            {/* HERO SECTION */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
              <motion.img
                src={birthdayData.heroImage}
                alt={birthdayData.name}
                className="absolute inset-0 w-full h-full object-cover opacity-40"
                animate={{ scale: [1, 1.05] }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'linear',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/50 to-zinc-950" />

              <div className="relative z-10 text-center px-6">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="text-4xl md:text-6xl tracking-[0.3em] font-light mb-4"
                >
                  HAPPY BIRTHDAY
                </motion.h1>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.6 }}
                  className="text-xl md:text-2xl tracking-widest text-zinc-400"
                >
                  Another chapter. Another collection of memories.
                </motion.h2>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 font-sans text-[10px] tracking-[0.3em] uppercase"
              >
                <span>Scroll</span>
                <span className="w-px h-8 bg-gradient-to-b from-amber-glow to-transparent animate-pulse" />
              </motion.div>
            </section>

            <GiftBox message={birthdayData.giftMessage} />

            <PersonalMessage lines={birthdayData.message} />

            <MemoryGallery photos={birthdayData.photos} />

            <StorySection items={birthdayData.timeline} />

            <Cake />

            <Finale name={birthdayData.name} subMessage={birthdayData.finaleSub} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
