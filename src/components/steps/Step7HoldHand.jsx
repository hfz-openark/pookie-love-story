import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/soundEngine';

export default function Step7HoldHand({ onNext, triggerHeartBurst, setAnswers }) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);

  const moveNoButton = () => {
    sound.playPop();
    const randomX = (Math.random() - 0.5) * 260;
    const randomY = (Math.random() - 0.5) * 200;
    setNoPos({ x: randomX, y: randomY });
    setNoCount((prev) => prev + 1);
  };

  const handleYes = () => {
    sound.playHeartBurst();
    triggerHeartBurst();
    setAnswers((prev) => ({ ...prev, holdHand: 'YES 💖 Promise Made!' }));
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
      className="flex flex-col items-center text-center max-w-md mx-auto relative min-h-[380px]"
    >
      <span className="text-xs uppercase tracking-wider font-semibold text-[#FF4D8D] bg-[#FFD6E7] px-3 py-1 rounded-full mb-3">
        Question 7 of 8 🌙
      </span>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 font-poppins">
        Promise you'll hold my hand during the movie?
      </h2>

      {noCount > 2 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-semibold text-[#FF4D8D] mb-4 bg-white/80 px-3 py-1 rounded-full shadow-sm"
        >
          {noCount > 5 ? "Nice try! 'No' is not an option 😜" : "Hehe, you can't catch the No button! 🙈"}
        </motion.p>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full mt-4">
        {/* Huge YES Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleYes}
          className="w-full sm:w-auto px-10 py-5 rounded-3xl glow-button text-white font-extrabold text-xl shadow-xl flex items-center justify-center gap-2"
        >
          YES 💖
        </motion.button>

        {/* Tiny Moving Runaway NO Button */}
        <motion.button
          animate={{ x: noPos.x, y: noPos.y }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          onClick={moveNoButton}
          className="px-4 py-2 rounded-xl bg-gray-200 text-gray-600 text-xs font-medium border border-gray-300 shadow-sm transition-all pointer-events-auto"
        >
          No 🙈
        </motion.button>
      </div>
    </motion.div>
  );
}
