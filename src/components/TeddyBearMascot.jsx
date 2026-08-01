import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TeddyBearMascot({ currentStep }) {
  const [bubbleText, setBubbleText] = useState('Hi Pookie! 💖');
  const [isWaving, setIsWaving] = useState(false);

  const stepReactions = [
    'Ready for the cutest story? ✨',
    'Tell me how you feel! 🥰',
    'Movie night excitement! 🍿',
    'Popcorn sharing is serious business! 😋',
    'Ooh, best nickname ever! 🎀',
    'That vibe sounds perfect! 🌅',
    'Aww, write something sweet! 💌',
    'Hehe try clicking No! 🙈',
    'Answer with your heart! ❤️',
    'Yay! You completed our love story! 🎉'
  ];

  const handleClickBear = () => {
    setIsWaving(true);
    const text = stepReactions[currentStep] || 'You are so adorable! 🧸';
    setBubbleText(text);
    setTimeout(() => setIsWaving(false), 1200);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end pointer-events-none">
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep + bubbleText}
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.8 }}
          className="pointer-events-auto bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl rounded-br-none shadow-lg border border-[#FFC1D9] text-xs font-semibold text-[#FF4D8D] mb-2 max-w-[180px] text-center"
        >
          {stepReactions[currentStep] || bubbleText}
        </motion.div>
      </AnimatePresence>

      {/* Interactive Teddy Bear */}
      <motion.button
        onClick={handleClickBear}
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto relative w-16 h-16 sm:w-20 sm:h-20 drop-shadow-xl focus:outline-none"
        title="Click me for cute cuddles!"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Bear Ears */}
          <circle cx="50" cy="50" r="30" fill="#D4A373" stroke="#B07D4F" strokeWidth="4" />
          <circle cx="50" cy="50" r="18" fill="#F4ACB7" />
          <circle cx="150" cy="50" r="30" fill="#D4A373" stroke="#B07D4F" strokeWidth="4" />
          <circle cx="150" cy="50" r="18" fill="#F4ACB7" />

          {/* Bear Head */}
          <circle cx="100" cy="95" r="65" fill="#E6B89C" stroke="#B07D4F" strokeWidth="4" />

          {/* Snout */}
          <ellipse cx="100" cy="110" rx="28" ry="20" fill="#FFF0F5" />
          {/* Nose */}
          <ellipse cx="100" cy="100" rx="10" ry="7" fill="#6B4226" />
          {/* Smile */}
          <path d="M 94 112 Q 100 120 106 112" fill="none" stroke="#6B4226" strokeWidth="3" strokeLinecap="round" />

          {/* Eyes */}
          <circle cx="75" cy="85" r="7" fill="#3A2312" />
          <circle cx="77" cy="83" r="2.5" fill="#FFF" />
          <circle cx="125" cy="85" r="7" fill="#3A2312" />
          <circle cx="127" cy="83" r="2.5" fill="#FFF" />

          {/* Blush */}
          <circle cx="62" cy="105" r="10" fill="#FF85B3" opacity="0.6" />
          <circle cx="138" cy="105" r="10" fill="#FF85B3" opacity="0.6" />

          {/* Bowtie / Heart */}
          <path d="M 88 150 Q 100 142 112 150 Q 100 168 88 150 Z" fill="#FF4D8D" />
          
          {/* Waving Paw */}
          <motion.g
            animate={isWaving ? { rotate: [0, 25, -15, 25, 0] } : { rotate: 0 }}
            transition={{ duration: 1 }}
            style={{ transformOrigin: '150px 140px' }}
          >
            <circle cx="160" cy="140" r="18" fill="#D4A373" stroke="#B07D4F" strokeWidth="3" />
            <circle cx="160" cy="140" r="9" fill="#F4ACB7" />
          </motion.g>
        </svg>
      </motion.button>
    </div>
  );
}
