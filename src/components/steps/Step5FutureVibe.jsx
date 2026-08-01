import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/soundEngine';

const vibes = [
  { id: 'cafe', title: 'Cute café date', emoji: '🍜', desc: 'Sipping warm drinks & talking for hours' },
  { id: 'movie', title: 'Movie marathon', emoji: '🎬', desc: 'Blankets, snacks & cozy snuggles' },
  { id: 'sunset', title: 'Sunset walk', emoji: '🌅', desc: 'Holding hands under golden skies' },
  { id: 'travel', title: 'Travel together', emoji: '✈️', desc: 'Exploring new beautiful places' },
];

export default function Step5FutureVibe({ onNext, triggerHeartBurst, setAnswers }) {
  const handleSelect = (vibe) => {
    sound.playHeartBurst();
    triggerHeartBurst();
    setAnswers((prev) => ({ ...prev, futureVibe: `${vibe.emoji} ${vibe.title}` }));
    setTimeout(() => {
      onNext();
    }, 450);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center max-w-lg mx-auto"
    >
      <span className="text-xs uppercase tracking-wider font-semibold text-[#FF4D8D] bg-[#FFD6E7] px-3 py-1 rounded-full mb-3">
        Question 5 of 8 🎀
      </span>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 font-poppins">
        Pick our future vibe
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {vibes.map((v, idx) => (
          <motion.button
            key={v.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSelect(v)}
            className="p-5 rounded-2xl glass-card glass-card-hover text-left flex flex-col gap-1.5 border border-[#FFC1D9] group"
          >
            <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">
              {v.emoji}
            </div>
            <h3 className="font-bold text-lg text-gray-800 group-hover:text-[#FF4D8D] transition-colors">
              {v.title}
            </h3>
            <p className="text-xs text-gray-600 leading-snug">
              {v.desc}
            </p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
