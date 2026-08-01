import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import BackgroundCanvas from './components/BackgroundCanvas';
import TeddyBearMascot from './components/TeddyBearMascot';
import MusicPlayer from './components/MusicPlayer';
import ComplimentToast from './components/ComplimentToast';
import EasterEggModal from './components/EasterEggModal';

import Step0Landing from './components/steps/Step0Landing';
import Step1Mood from './components/steps/Step1Mood';
import Step2MovieExcitement from './components/steps/Step2MovieExcitement';
import Step3Popcorn from './components/steps/Step3Popcorn';
import Step4Nickname from './components/steps/Step4Nickname';
import Step5FutureVibe from './components/steps/Step5FutureVibe';
import Step6FavoriteThing from './components/steps/Step6FavoriteThing';
import Step7HoldHand from './components/steps/Step7HoldHand';
import Step8FinalQuestion from './components/steps/Step8FinalQuestion';
import Step9FinalReveal from './components/steps/Step9FinalReveal';

import { sound } from './utils/soundEngine';

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [heartBurstCount, setHeartBurstCount] = useState(0);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const [answers, setAnswers] = useState({
    mood: '',
    excitement: '100%',
    popcorn: '',
    nickname: 'Pookie 💖',
    futureVibe: '',
    favoriteThing: '',
    holdHand: 'YES 💖',
    keepSmiling: 'Always ❤️',
  });

  const triggerHeartBurst = () => {
    setHeartBurstCount((prev) => prev + 1);
  };

  const handleNextStep = () => {
    sound.playPop();
    setCurrentStep((prev) => Math.min(prev + 1, 9));
  };

  const handleRestart = () => {
    sound.playPop();
    setCurrentStep(0);
  };

  const handleLogoClick = () => {
    sound.playPop();
    const newCount = logoClickCount + 1;
    setLogoClickCount(newCount);
    if (newCount >= 5) {
      sound.playFanfare();
      triggerHeartBurst();
      setShowEasterEgg(true);
      setLogoClickCount(0);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <Step0Landing onNext={handleNextStep} />;
      case 1:
        return (
          <Step1Mood
            onNext={handleNextStep}
            triggerHeartBurst={triggerHeartBurst}
            setAnswers={setAnswers}
          />
        );
      case 2:
        return (
          <Step2MovieExcitement
            onNext={handleNextStep}
            triggerHeartBurst={triggerHeartBurst}
            setAnswers={setAnswers}
          />
        );
      case 3:
        return (
          <Step3Popcorn
            onNext={handleNextStep}
            triggerHeartBurst={triggerHeartBurst}
            setAnswers={setAnswers}
          />
        );
      case 4:
        return (
          <Step4Nickname
            onNext={handleNextStep}
            triggerHeartBurst={triggerHeartBurst}
            setAnswers={setAnswers}
          />
        );
      case 5:
        return (
          <Step5FutureVibe
            onNext={handleNextStep}
            triggerHeartBurst={triggerHeartBurst}
            setAnswers={setAnswers}
          />
        );
      case 6:
        return (
          <Step6FavoriteThing
            onNext={handleNextStep}
            triggerHeartBurst={triggerHeartBurst}
            setAnswers={setAnswers}
          />
        );
      case 7:
        return (
          <Step7HoldHand
            onNext={handleNextStep}
            triggerHeartBurst={triggerHeartBurst}
            setAnswers={setAnswers}
          />
        );
      case 8:
        return (
          <Step8FinalQuestion
            onNext={handleNextStep}
            triggerHeartBurst={triggerHeartBurst}
            setAnswers={setAnswers}
          />
        );
      case 9:
        return <Step9FinalReveal answers={answers} onRestart={handleRestart} />;
      default:
        return <Step0Landing onNext={handleNextStep} />;
    }
  };

  return (
    <div className={`min-h-screen relative flex flex-col justify-between overflow-x-hidden transition-colors duration-1000 ${
      currentStep === 9 ? 'bg-gradient-to-br from-[#FFC1D9] via-[#FFD6E7] to-[#F5E6FF]' : 'bg-mesh-animated'
    }`}>
      {/* Background Interactive Particles Canvas */}
      <BackgroundCanvas heartBurstTrigger={heartBurstCount} />

      {/* Top Header Navigation */}
      <header className="relative z-30 pt-6 px-4 flex justify-between items-center max-w-4xl mx-auto w-full">
        {/* Heart Logo with Easter Egg Trigger */}
        <button
          onClick={handleLogoClick}
          className="flex items-center gap-2 group focus:outline-none"
          title="Click 5 times for a secret surprise! 💕"
        >
          <motion.div
            whileHover={{ scale: 1.2, rotate: 12 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-2xl glass-card border border-[#FFC1D9] text-[#FF4D8D] bg-white/80 shadow-md"
          >
            <Heart className="w-5 h-5 fill-[#FF4D8D]" />
          </motion.div>
          <span className="font-pacifico text-lg text-[#FF4D8D] font-bold hidden sm:inline">
            Pookie World
          </span>
        </button>

        {/* Progress Indicator Dots */}
        {currentStep > 0 && currentStep < 9 && (
          <div className="flex gap-1.5 items-center bg-white/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#FFC1D9]">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === currentStep - 1
                    ? 'w-6 bg-[#FF4D8D]'
                    : i < currentStep - 1
                    ? 'w-2 bg-[#FF85B3]'
                    : 'w-2 bg-gray-200'
                }`}
              />
            ))}
          </div>
        )}

        <MusicPlayer />
      </header>

      {/* Main Interactive Stage Container */}
      <main className="relative z-20 flex-1 flex items-center justify-center p-4 sm:p-6 my-auto">
        <AnimatePresence mode="wait">
          <motion.div key={currentStep} className="w-full">
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Teddy Bear Mascot */}
      <TeddyBearMascot currentStep={currentStep} />

      {/* Compliment Toast Popups */}
      <ComplimentToast />

      {/* Easter Egg Modal */}
      <EasterEggModal
        isOpen={showEasterEgg}
        onClose={() => setShowEasterEgg(false)}
      />
    </div>
  );
}
