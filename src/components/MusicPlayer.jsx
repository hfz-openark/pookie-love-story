import React, { useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { sound } from '../utils/soundEngine';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggle = () => {
    const active = sound.toggleBgm();
    setIsPlaying(active);
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <button
        onClick={handleToggle}
        className={`flex items-center gap-2 px-3 py-2 rounded-full glass-card border border-[#FFC1D9] text-[#FF4D8D] text-xs font-semibold shadow-md transition-all duration-300 hover:scale-105 ${
          isPlaying ? 'bg-[#FFD6E7]/80 ring-2 ring-[#FF4D8D]/40' : 'bg-white/80'
        }`}
      >
        <Music className={`w-4 h-4 ${isPlaying ? 'animate-spin text-[#FF4D8D]' : 'text-gray-400'}`} style={{ animationDuration: '6s' }} />
        <span className="hidden sm:inline">{isPlaying ? 'Soft Music ON 🎵' : 'Play Music 🎶'}</span>
        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-[#FF4D8D]" />
        ) : (
          <VolumeX className="w-4 h-4 text-gray-400" />
        )}
      </button>
    </div>
  );
}
