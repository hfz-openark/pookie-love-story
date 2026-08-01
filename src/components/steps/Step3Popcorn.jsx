import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/soundEngine';

const options = [
  { id: 'steal', label: "🍿 I'd steal yours" },
  { id: 'share', label: "🫶 I'd share mine" },
  { id: 'feed', label: "❤️ We'd feed each other" },
];

export default function Step3Popcorn({ onNext, triggerHeartBurst, setAnswers }) {
  const handleSelect = (opt) => {
    sound.playHeartBurst();
    triggerHeartBurst();
    setAnswers((prev) => ({ ...prev, popcorn: opt.label }));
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
        Question 3 of 8 🌷
      </span>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 font-poppins">
        If we shared popcorn...
      </h2>

      <div className="flex flex-col gap-4 w-full">
        {options.map((opt, idx) => (
          <motion.button
            key={opt.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleSelect(opt)}
            className="p-4 rounded-2xl glass-card glass-card-hover text-base sm:text-lg font-semibold text-gray-700 hover:text-[#FF4D8D] hover:bg-white flex items-center justify-center gap-3 border border-[#FFC1D9]"
          >
            {opt.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
