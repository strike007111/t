'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X, Stars } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function SecretSurprise() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hidden Floating Glowing Heart Trigger */}
      <div className="py-8 flex justify-center">
        <motion.button
          whileHover={{ scale: 1.25, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 3 }}
          onClick={() => setIsOpen(true)}
          className="p-3 rounded-full bg-rose-soft/80 border border-rose-gold/40 shadow-gold-glow cursor-pointer group"
          title="Hidden secret heart..."
        >
          <Heart className="w-5 h-5 text-rose-romantic fill-rose-romantic group-hover:scale-110 transition-transform" />
        </motion.button>
      </div>

      {/* Galaxy Hearts Fullscreen Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 glass-dark text-white select-none overflow-hidden"
          >
            {/* Animated Galaxy Background Canvas Effect */}
            <div className="absolute inset-0 pointer-events-none opacity-60">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-purple-900 via-rose-900 to-indigo-900 rounded-full blur-[100px] animate-pulse" />
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 z-50 p-3 text-white/80 hover:text-white bg-white/10 rounded-full backdrop-blur-md"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative z-10 text-center max-w-lg space-y-6"
            >
              {/* Giant Star-Heart Icon */}
              <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 360],
                  }}
                  transition={{
                    scale: { repeat: Infinity, duration: 2 },
                    rotate: { repeat: Infinity, duration: 25, ease: 'linear' },
                  }}
                  className="w-28 h-28 rounded-full bg-gradient-to-r from-gold via-rose-gold to-purple-500 flex items-center justify-center shadow-gold-glow"
                >
                  <Heart className="w-16 h-16 text-white fill-white" />
                </motion.div>

                {/* Floating Stars around Heart */}
                {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [0.8, 1.3, 0.8] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                    className="absolute"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-60px)`,
                    }}
                  >
                    <Stars className="w-5 h-5 text-gold fill-gold" />
                  </motion.div>
                ))}
              </div>

              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-medium border border-gold/30">
                  <Sparkles className="w-3.5 h-3.5" /> Hidden Easter Egg Unlocked
                </span>

                <h2 className="font-serif text-3xl sm:text-4xl gold-text-gradient font-bold">
                  You found my hidden surprise ❤️
                </h2>
              </div>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-sans max-w-md mx-auto">
                No matter how vast the universe is, my love for you shines brighter than every star in the sky, Malek.
              </p>

              <button
                onClick={() => setIsOpen(false)}
                className="py-3 px-8 rounded-full bg-gradient-to-r from-rose-gold to-gold text-white font-medium shadow-gold-glow hover:scale-105 transition-transform"
              >
                Close Galaxy Surprise ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
