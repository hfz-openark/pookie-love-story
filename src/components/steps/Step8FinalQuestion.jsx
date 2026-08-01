import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/soundEngine';

const options = [
  { id: 'always', label: 'Always ❤️' },
  { id: 'absolutely', label: 'Absolutely 💖' },
  { id: 'forever', label: 'Forever 🌸' },
];

export default function Step8FinalQuestion({ onNext, triggerHeartBurst, setAnswers }) {
  const handleSelect = (opt) => {
    sound.playFanfare();
    triggerHeartBurst();
    setAnswers((prev) => ({ ...prev, keepSmiling: opt.label }));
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
      className="flex flex-col items-center text-center max-w-md mx-auto"
    >
      <span className="text-xs uppercase tracking-wider font-semibold text-[#FF4D8D] bg-[#FFD6E7] px-3 py-1 rounded-full mb-3">
        Final Question 💘
      </span>

      <p className="text-sm font-medium text-gray-500 mb-1">
        One more question...
      </p>
      
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 font-poppins">
        Can I keep making you smile?
      </h2>

      <div className="flex flex-col gap-4 w-full">
        {options.map((opt, idx) => (
          <motion.button
            key={opt.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSelect(opt)}
            className="p-5 rounded-2xl glass-card glass-card-hover text-lg font-bold text-gray-800 hover:text-[#FF4D8D] hover:bg-white flex items-center justify-center gap-2 border border-[#FFC1D9]"
          >
            {opt.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
