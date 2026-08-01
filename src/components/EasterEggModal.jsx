import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Heart, Sparkles, X } from 'lucide-react';

export default function EasterEggModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.7, rotate: 5 }}
            transition={{ type: 'spring', damping: 18, stiffness: 220 }}
            className="relative w-full max-w-sm p-6 text-center rounded-3xl glass-card border-2 border-[#FF4D8D] bg-white/95 shadow-2xl overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-[#FFC1D9] rounded-full blur-2xl opacity-60 pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-[#E8D7FF] rounded-full blur-2xl opacity-60 pointer-events-none" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="inline-flex p-4 mb-4 rounded-full bg-gradient-to-tr from-[#FF4D8D] to-[#FF85B3] text-white shadow-lg shadow-[#FF4D8D]/40"
            >
              <Award className="w-10 h-10" />
            </motion.div>

            <h3 className="text-2xl font-bold font-pacifico text-[#FF4D8D] mb-1">
              Achievement Unlocked! 💕
            </h3>

            <div className="inline-block px-4 py-1.5 mb-3 rounded-full bg-[#FFD6E7] text-[#E6005C] text-sm font-semibold tracking-wide">
              Official Pookie 👑
            </div>

            <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
              You found the secret Easter Egg! You are certified 100% cute, adorable, and officially my favorite person in the whole universe. ✨
            </p>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-2xl glow-button text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              Claim My Title Forever
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
