import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

const compliments = [
  "You're ridiculously adorable. 💖",
  "Your smile deserves its own movie. 🎬",
  "You make pink look even prettier. 🌸",
  "I hope today makes you smile as much as you make me smile. 🥰",
  "You're my favorite notification. 📱✨",
  "Thinking about you gives me butterflies! 🦋",
  "You are pure sunshine wrapped in magic. ☀️✨"
];

export default function ComplimentToast() {
  const [toastIndex, setToastIndex] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger initial toast after 5 seconds
    const initialTimer = setTimeout(() => {
      showRandomToast();
    }, 5000);

    // Repeat every 15 seconds
    const interval = setInterval(() => {
      showRandomToast();
    }, 15000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const showRandomToast = () => {
    const randomIndex = Math.floor(Math.random() * compliments.length);
    setToastIndex(randomIndex);
    setVisible(true);
    setTimeout(() => {
      setVisible(false);
    }, 5000);
  };

  return (
    <div className="fixed bottom-20 left-4 z-40 pointer-events-none max-w-xs sm:max-w-sm">
      <AnimatePresence>
        {visible && toastIndex !== null && (
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 250 }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl glass-card border border-[#FFC1D9] bg-white/90 shadow-xl"
          >
            <div className="p-2 rounded-full bg-[#FFD6E7] text-[#FF4D8D]">
              <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
            </div>
            <p className="text-xs sm:text-sm font-medium text-gray-700 leading-snug">
              {compliments[toastIndex]}
            </p>
            <Heart className="w-4 h-4 text-[#FF4D8D] fill-[#FF4D8D] shrink-0 ml-auto animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
