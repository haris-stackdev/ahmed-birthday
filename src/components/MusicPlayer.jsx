import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';

export default function MusicPlayer({ src }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    const onError = () => setAvailable(false);
    audio.addEventListener('error', onError);
    return () => audio.removeEventListener('error', onError);
  }, []);

  const toggle = () => {
    if (!available) return;
    const audio = audioRef.current;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 6.5, duration: 0.8 }}
      className="fixed bottom-6 right-6 z-[500] flex items-center gap-3 rounded-full border border-amber-50/10 bg-white/5 backdrop-blur-xl px-3 py-2 pr-5"
    >
      <button
        onClick={toggle}
        data-cursor-hover
        aria-label={playing ? 'Pause music' : 'Play music'}
        className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-glow to-zinc-700 flex items-center justify-center text-zinc-950 shrink-0 disabled:opacity-40"
        disabled={!available}
      >
        {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
      </button>
      <div className="flex items-end gap-[3px] h-4">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-[3px] rounded-sm bg-amber-glow"
            style={{
              height: playing ? undefined : '4px',
              animation: playing
                ? `musicBounce 0.9s ease-in-out infinite`
                : 'none',
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>
      <span className="hidden sm:inline text-xs tracking-wide text-zinc-400 font-sans whitespace-nowrap">
        {available ? 'Our birthday soundtrack' : 'Add music/birthday.mp3'}
      </span>
      <audio ref={audioRef} loop preload="none">
        <source src={src} type="audio/mpeg" />
      </audio>
      <style>{`
        @keyframes musicBounce {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }
      `}</style>
    </motion.div>
  );
}
