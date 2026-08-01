import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/soundEngine';

const nicknames = [
  { id: 'pookie', label: 'Pookie 💖' },
  { id: 'baby', label: 'Baby 🌸' },
  { id: 'sunshine', label: 'Sunshine ☀️' },
  { id: 'love', label: 'Love ❤️' },
];

export default function Step4Nickname({ onNext, triggerHeartBurst, setAnswers }) {
  const handleSelect = (nick) => {
    sound.playHeartBurst();
    triggerHeartBurst();
    setAnswers((prev) => ({ ...prev, nickname: nick.label }));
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
        Question 4 of 8 💌
      </span>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 font-poppins">
        Which nickname do you like the most?
      </h2>

      <div className="grid grid-cols-2 gap-4 w-full">
        {nicknames.map((nick, idx) => (
          <motion.button
            key={nick.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(nick)}
            className="p-5 rounded-2xl glass-card glass-card-hover text-lg font-bold text-gray-800 hover:text-[#FF4D8D] hover:bg-white flex flex-col items-center justify-center gap-1 border border-[#FFC1D9]"
          >
            {nick.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
