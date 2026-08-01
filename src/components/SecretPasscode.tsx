'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Heart, KeyRound, Sparkles, HelpCircle } from 'lucide-react';
import { siteContent } from '@/data/content';
import { audioEngine } from '@/utils/audio';

interface SecretPasscodeProps {
  onUnlock: () => void;
}

export default function SecretPasscode({ onUnlock }: SecretPasscodeProps) {
  const [inputCode, setInputCode] = useState('');
  const [error, setError] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  // Preload River Flows in You so it can start on unlock
  useEffect(() => {
    audioEngine.init(siteContent.music.audioUrl, siteContent.music.defaultVolume);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim().toUpperCase() === siteContent.passcode.toUpperCase()) {
      setIsUnlocking(true);
      audioEngine.startWithFadeIn();
      setTimeout(() => {
        onUnlock();
      }, 1800);
    } else {
      setError(true);
      setTimeout(() => setError(false), 900);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 romantic-bg overflow-hidden select-none"
    >
      {/* Ambient background particles for passcode screen */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-rose-soft/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold-light/40 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <AnimatePresence mode="wait">
          {!isUnlocking ? (
            <motion.div
              key="lock-card"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="glass-panel rounded-3xl p-8 text-center shadow-luxury border border-rose-gold/30"
            >
              {/* Header Heart Icon */}
              <div className="relative mx-auto w-24 h-24 mb-6 flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.08, 1],
                    boxShadow: [
                      '0 0 20px rgba(232, 165, 152, 0.3)',
                      '0 0 40px rgba(212, 175, 55, 0.6)',
                      '0 0 20px rgba(232, 165, 152, 0.3)',
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-tr from-rose-gold via-rose-soft to-gold/30 flex items-center justify-center shadow-luxury"
                >
                  <Heart className="w-10 h-10 text-rose-romantic fill-rose-soft" />
                </motion.div>

                <div className="absolute -bottom-1 -right-1 p-2 bg-white rounded-full shadow-md border border-gold/30">
                  <Lock className="w-4 h-4 text-gold-dark" />
                </div>
              </div>

              {/* Secret Intro Text */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-soft/60 text-rose-romantic text-xs font-medium mb-3 border border-rose-gold/20">
                <Sparkles className="w-3.5 h-3.5" /> Private Experience
              </span>

              <h1 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2 tracking-wide font-semibold">
                Secret Access
              </h1>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 font-sans">
                A little surprise was created only for you ❤️
              </p>

              {/* Passcode Input Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-rose-gold">
                    <KeyRound className="w-5 h-5" />
                  </div>

                  <input
                    type="password"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    placeholder="Enter Secret Passcode..."
                    className={`w-full pl-11 pr-12 py-3.5 rounded-2xl bg-white/80 border text-center font-sans text-lg tracking-widest text-gray-800 placeholder:text-gray-400 placeholder:tracking-normal outline-none transition-all duration-300 ${
                      error
                        ? 'border-red-400 animate-shake shadow-md'
                        : 'border-rose-gold/30 focus:border-gold focus:ring-2 focus:ring-gold/20'
                    }`}
                    autoFocus
                  />

                  <button
                    type="button"
                    onClick={() => setShowHint(!showHint)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-rose-gold transition-colors"
                    title="Need a hint?"
                  >
                    <HelpCircle className="w-5 h-5" />
                  </button>
                </div>

                {/* Optional Hint Dropdown */}
                {showHint && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-xs text-rose-romantic bg-rose-soft/50 p-2.5 rounded-xl border border-rose-gold/20 italic"
                  >
                    💡 Hint: {siteContent.passcodeHint}
                  </motion.p>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-gold via-rose-romantic to-gold text-white font-medium shadow-luxury tracking-wide flex items-center justify-center gap-2 text-base transition-all"
                >
                  <Heart className="w-4 h-4 fill-white" /> Unlock My World
                </motion.button>
              </form>

              {/* Direct Quick Unlock Link for convenience */}
              <button
                onClick={() => {
                  setInputCode(siteContent.passcode);
                  setIsUnlocking(true);
                  audioEngine.startWithFadeIn();
                  setTimeout(() => onUnlock(), 1600);
                }}
                className="mt-4 text-xs text-gray-500 hover:text-rose-romantic underline transition-colors"
              >
                Or tap here to auto-unlock as Malek ❤️
              </button>
            </motion.div>
          ) : (
            /* Unlocking Transition Animation */
            <motion.div
              key="unlocking"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <motion.div
                animate={{
                  scale: [1, 1.4, 2],
                  opacity: [1, 1, 0],
                  rotate: [0, 15, -15, 0],
                }}
                transition={{ duration: 1.6, ease: 'easeInOut' }}
                className="w-28 h-28 mx-auto mb-6 rounded-full bg-gradient-to-r from-gold via-rose-gold to-rose-romantic flex items-center justify-center shadow-gold-glow"
              >
                <Heart className="w-16 h-16 text-white fill-white" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif text-2xl text-rose-romantic font-semibold tracking-wide"
              >
                Welcome, Malek ❤️
              </motion.p>
              <p className="text-gray-600 text-sm mt-1">Unsealing your private world...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
