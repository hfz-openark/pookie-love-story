import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export default function Step2MovieExcitement({ onNext, triggerHeartBurst, setAnswers }) {
  const [sliderVal, setSliderVal] = useState(30);
  const [isMaxed, setIsMaxed] = useState(false);

  const handleChange = (e) => {
    const val = Number(e.target.value);
    setSliderVal(val);
    if (val >= 95 && !isMaxed) {
      setIsMaxed(true);
      sound.playHeartBurst();
      triggerHeartBurst();
    }
  };

  const handleContinue = () => {
    sound.playPop();
    setAnswers((prev) => ({ ...prev, excitement: `${sliderVal}%` }));
    onNext();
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
        Question 2 of 8 💕
      </span>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 font-poppins">
        How excited are you for our movie date?
      </h2>

      <div className="w-full p-6 rounded-3xl glass-card border border-[#FFC1D9] mb-6 relative overflow-hidden">
        <div className="flex justify-between items-center text-xs sm:text-sm font-semibold text-gray-600 mb-4">
          <span>Not at all 😒</span>
          <span className="text-[#FF4D8D] font-bold text-lg">{sliderVal}%</span>
          <span>OMG I CAN'T WAIT 😍</span>
        </div>

        {/* Custom Range Slider */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderVal}
          onChange={handleChange}
          className="w-full h-3 bg-[#FFD6E7] rounded-lg appearance-none cursor-pointer accent-[#FF4D8D]"
        />

        {/* Dynamic Hearts Visualizer */}
        <div className="flex justify-center gap-1.5 mt-4 min-h-[32px] items-center">
          {Array.from({ length: Math.floor(sliderVal / 10) }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-[#FF4D8D]"
            >
              <Heart className="w-5 h-5 fill-[#FF4D8D]" />
            </motion.div>
          ))}
        </div>

        {/* Awwww I knew it unlock popup */}
        <AnimatePresence>
          {isMaxed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mt-4 p-3 rounded-2xl bg-[#FFD6E7] border border-[#FF4D8D]/40 text-[#E6005C] font-bold text-sm flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-[#E6005C]" />
              <span>Awwww I knew it 😌💕</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleContinue}
        disabled={sliderVal < 50}
        className={`w-full py-4 rounded-2xl font-bold text-base shadow-md flex items-center justify-center gap-2 transition-all ${
          sliderVal >= 50
            ? 'glow-button text-white cursor-pointer'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
        }`}
      >
        <span>Continue</span>
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </motion.div>
  );
}
