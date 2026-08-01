import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Send } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export default function Step6FavoriteThing({ onNext, triggerHeartBurst, setAnswers }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const favoriteText = text.trim();
    localStorage.setItem('pookie_favorite_thing', favoriteText);
    sound.playHeartBurst();
    triggerHeartBurst();
    setAnswers((prev) => ({ ...prev, favoriteThing: favoriteText }));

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
        Question 6 of 8 🥹
      </span>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 font-poppins">
        What's your favorite thing about us?
      </h2>

      <form onSubmit={handleSubmit} className="w-full">
        <div className="relative mb-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tell me something that'll make me smile..."
            rows={4}
            className="w-full p-4 rounded-2xl glass-card border border-[#FFC1D9] focus:outline-none focus:ring-2 focus:ring-[#FF4D8D] text-gray-800 placeholder-gray-400 text-sm sm:text-base resize-none"
          />
          <Heart className="absolute bottom-4 right-4 w-5 h-5 text-[#FF4D8D]/40 pointer-events-none" />
        </div>

        <motion.button
          whileHover={{ scale: text.trim() ? 1.04 : 1 }}
          whileTap={{ scale: text.trim() ? 0.96 : 1 }}
          disabled={!text.trim()}
          type="submit"
          className={`w-full py-4 rounded-2xl font-bold text-base shadow-md flex items-center justify-center gap-2 transition-all ${
            text.trim()
              ? 'glow-button text-white cursor-pointer'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <span>Save Memory</span>
          <Send className="w-4 h-4" />
        </motion.button>
      </form>
    </motion.div>
  );
}
