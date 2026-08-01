import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Calendar, Clock, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

const loveLetterParagraphs = [
  "Every moment with you feels like my favorite scene.",
  "I can't wait to laugh, tease you, steal a little popcorn, and make new memories together.",
  "Thank you for saying yes to this date.",
  "Tonight is going to be one of my favorite memories.",
  "See you soon, Pookie. ❤️"
];

export default function Step9FinalReveal({ answers, onRestart }) {
  const [typedIndex, setTypedIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 0 });

  // Fire confetti on mount
  useEffect(() => {
    sound.playFanfare();

    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.4), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.6, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  // Typewriter effect
  useEffect(() => {
    if (typedIndex < loveLetterParagraphs.length) {
      const fullPara = loveLetterParagraphs[typedIndex];
      let charIdx = 0;
      const interval = setInterval(() => {
        setTypedText(fullPara.slice(0, charIdx + 1));
        charIdx++;
        if (charIdx === fullPara.length) {
          clearInterval(interval);
          setTimeout(() => {
            setTypedIndex((prev) => prev + 1);
          }, 600);
        }
      }, 40);
      return () => clearInterval(interval);
    }
  }, [typedIndex]);

  // Countdown timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59, hours: prev.hours };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const savedFavorite = answers.favoriteThing || localStorage.getItem('pookie_favorite_thing') || "Every little laugh we share!";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center text-center max-w-xl mx-auto py-4"
    >
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#FF4D8D] to-[#FF85B3] flex items-center justify-center text-white shadow-xl shadow-[#FF4D8D]/40 mb-4"
      >
        <Heart className="w-8 h-8 fill-white" />
      </motion.div>

      <span className="text-xs uppercase tracking-widest font-bold text-[#E6005C] bg-[#FFD6E7] px-4 py-1.5 rounded-full mb-4">
        Official Date Confirmed 🌹
      </span>

      <h1 className="text-3xl sm:text-4xl font-bold font-pacifico text-[#FF4D8D] mb-6">
        See You Soon, {answers.nickname || 'Pookie'}! 💖
      </h1>

      {/* Love Letter Typewriter Box */}
      <div className="w-full p-6 sm:p-8 rounded-3xl glass-card border-2 border-[#FFC1D9] bg-white/80 shadow-2xl mb-8 text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 text-[#FF4D8D]/20 pointer-events-none">
          <Sparkles className="w-16 h-16" />
        </div>

        <div className="space-y-4 font-poppins text-gray-800 text-sm sm:text-base leading-relaxed">
          {loveLetterParagraphs.slice(0, typedIndex).map((para, i) => (
            <p key={i} className="text-gray-800 font-medium">
              {para}
            </p>
          ))}
          {typedIndex < loveLetterParagraphs.length && (
            <p className="text-[#FF4D8D] font-bold">
              {typedText}
              <span className="animate-pulse">|</span>
            </p>
          )}
        </div>
      </div>

      {/* Animated Countdown Clock to Movie Date */}
      <div className="w-full p-6 rounded-3xl glass-card border border-[#FFC1D9] mb-8 bg-gradient-to-r from-[#FFF5F9] to-[#F5E6FF]">
        <div className="flex items-center justify-center gap-2 text-[#FF4D8D] font-bold text-sm mb-3">
          <Clock className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
          <span>Countdown to Our Movie Date 🎬</span>
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
          <div className="p-3 rounded-2xl bg-white/90 shadow-sm border border-[#FFC1D9]">
            <span className="block text-2xl font-extrabold text-[#FF4D8D]">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="text-[10px] uppercase font-bold text-gray-500">Hours</span>
          </div>
          <div className="p-3 rounded-2xl bg-white/90 shadow-sm border border-[#FFC1D9]">
            <span className="block text-2xl font-extrabold text-[#FF4D8D]">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="text-[10px] uppercase font-bold text-gray-500">Mins</span>
          </div>
          <div className="p-3 rounded-2xl bg-white/90 shadow-sm border border-[#FFC1D9]">
            <span className="block text-2xl font-extrabold text-[#FF4D8D]">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="text-[10px] uppercase font-bold text-gray-500">Secs</span>
          </div>
        </div>
      </div>

      {/* Recap Summary of Her Answers */}
      <div className="w-full p-6 rounded-3xl glass-card border border-[#FFC1D9] mb-8 text-left">
        <h3 className="font-bold text-gray-800 text-base mb-4 flex items-center gap-2 text-[#FF4D8D]">
          <CheckCircle2 className="w-5 h-5 text-[#FF4D8D]" />
          Our Date Agreement Summary
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-white/70 border border-[#FFC1D9]">
            <span className="text-gray-500 block">Current Mood:</span>
            <span className="font-bold text-gray-800">{answers.mood || '🥰 Excited'}</span>
          </div>
          <div className="p-3 rounded-xl bg-white/70 border border-[#FFC1D9]">
            <span className="text-gray-500 block">Popcorn Plan:</span>
            <span className="font-bold text-gray-800">{answers.popcorn || '❤️ We feed each other'}</span>
          </div>
          <div className="p-3 rounded-xl bg-white/70 border border-[#FFC1D9]">
            <span className="text-gray-500 block">Future Vibe:</span>
            <span className="font-bold text-gray-800">{answers.futureVibe || '🎬 Movie marathon'}</span>
          </div>
          <div className="p-3 rounded-xl bg-white/70 border border-[#FFC1D9]">
            <span className="text-gray-500 block">Hand Holding:</span>
            <span className="font-bold text-gray-800">{answers.holdHand || 'YES 💖'}</span>
          </div>
        </div>

        {/* Replayed Favorite Thing */}
        <div className="mt-4 p-4 rounded-2xl bg-[#FFD6E7]/60 border border-[#FF4D8D]/30">
          <span className="text-xs font-bold text-[#E6005C] block mb-1">Your Favorite Thing About Us:</span>
          <p className="text-sm font-semibold italic text-gray-800">
            "{savedFavorite}"
          </p>
        </div>
      </div>

      <button
        onClick={onRestart}
        className="px-6 py-3 rounded-2xl glass-card border border-[#FFC1D9] text-[#FF4D8D] font-bold text-sm flex items-center gap-2 hover:bg-white transition-all shadow-md"
      >
        <RefreshCw className="w-4 h-4" />
        Replay Our Love Story
      </button>
    </motion.div>
  );
}
