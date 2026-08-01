import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export default function Step0Landing({ onNext }) {
  const handleStart = () => {
    sound.playHeartBurst();
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center text-center max-w-md mx-auto"
    >
      {/* Decorative Envelope Icon */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        className="w-20 h-20 mb-6 rounded-3xl glass-card flex items-center justify-center border-2 border-[#FFC1D9] shadow-xl text-[#FF4D8D]"
      >
        <Heart className="w-10 h-10 fill-[#FF4D8D] animate-pulse" />
      </motion.div>

      <h1 className="text-4xl sm:text-5xl font-bold font-pacifico text-[#FF4D8D] mb-4 drop-shadow-sm">
        Hey Pookie 💖
      </h1>

      <p className="text-base sm:text-lg text-gray-700 mb-8 font-medium leading-relaxed">
        I made a tiny little world just for you... <br />
        <span className="text-[#FF4D8D] font-semibold text-sm block mt-2">
          Ready to enter?
        </span>
      </p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleStart}
        className="glow-button text-white px-8 py-4 rounded-2xl font-bold text-base sm:text-lg shadow-lg flex items-center gap-3 group"
      >
        <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
        <span>✨ Enter Our Love Story</span>
      </motion.button>
    </motion.div>
  );
}
