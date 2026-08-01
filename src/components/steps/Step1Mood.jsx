import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/soundEngine';

const moods = [
  { id: 'happy', label: '😊 Happy' },
  { id: 'excited', label: '🥰 Excited' },
  { id: 'nervous', label: '😳 Nervous' },
  { id: 'thinking', label: '❤️ Thinking about you' },
];

export default function Step1Mood({ onNext, triggerHeartBurst, setAnswers }) {
  const handleSelect = (mood) => {
    sound.playHeartBurst();
    triggerHeartBurst();
    setAnswers((prev) => ({ ...prev, mood: mood.label }));
    setTimeout(() => {
      onNext();
    }, 400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center max-w-md mx-auto"
    >
      <span className="text-xs uppercase tracking-wider font-semibold text-[#FF4D8D] bg-[#FFD6E7] px-3 py-1 rounded-full mb-3">
        Question 1 of 8 🌸
      </span>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 font-poppins">
        What's your current mood?
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {moods.map((m, idx) => (
          <motion.button
            key={m.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSelect(m)}
            className="p-4 rounded-2xl glass-card glass-card-hover text-base sm:text-lg font-semibold text-gray-700 hover:text-[#FF4D8D] hover:bg-white flex items-center justify-center gap-2 border border-[#FFC1D9]"
          >
            {m.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
