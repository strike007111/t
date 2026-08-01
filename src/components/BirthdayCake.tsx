'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteContent } from '@/data/content';

export default function BirthdayCake() {
  const [isBlown, setIsBlown] = useState(false);

  const handleBlowCandles = () => {
    if (isBlown) return;
    setIsBlown(true);

    // Launch Confetti Burst
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E8A598', '#D4AF37', '#C85265', '#FBE4E8', '#F3E5AB'],
      });

      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#E8A598', '#D4AF37'],
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#C85265', '#FBE4E8'],
        });
      }, 400);
    } catch (e) {
      console.log('Confetti effect fired');
    }
  };

  return (
    <section id="birthday-cake" className="py-16 px-4 max-w-xl mx-auto text-center select-none">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-4 mb-10"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-soft text-rose-romantic text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" /> Section 12
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold">
          Your Birthday Cake 🎂
        </h2>
        <p className="text-gray-500 text-sm">Tap the button below to blow out your candles</p>
      </motion.div>

      {/* Cake Container */}
      <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-rose-gold/30 shadow-luxury flex flex-col items-center justify-center space-y-8">
        {/* Animated Cake Visual */}
        <div className="relative w-56 h-48 flex flex-col items-center justify-end">
          {/* Candles */}
          <div className="flex justify-center gap-6 mb-1 z-10">
            {[1, 2, 3].map((candle) => (
              <div key={candle} className="relative flex flex-col items-center">
                {/* Flame */}
                {!isBlown ? (
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 0.9, 1.1, 1],
                      opacity: [0.8, 1, 0.9, 1],
                    }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-4 h-6 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-white flex items-center justify-center shadow-gold-glow"
                  >
                    <Flame className="w-3 h-3 text-orange-600 fill-yellow-200" />
                  </motion.div>
                ) : (
                  /* Smoke particle after blown */
                  <motion.div
                    initial={{ opacity: 1, y: 0, scale: 0.5 }}
                    animate={{ opacity: 0, y: -25, scale: 1.5 }}
                    transition={{ duration: 1.5 }}
                    className="w-3 h-3 rounded-full bg-gray-400/60 blur-xs"
                  />
                )}

                {/* Candle Stick */}
                <div className="w-2.5 h-10 bg-gradient-to-b from-rose-soft via-white to-rose-gold rounded-t-sm border border-rose-gold/30 shadow-sm" />
              </div>
            ))}
          </div>

          {/* Top Layer */}
          <div className="w-40 h-14 bg-gradient-to-r from-rose-soft via-white to-champagne-light rounded-t-3xl border border-rose-gold/30 shadow-md relative overflow-hidden flex items-center justify-center">
            <div className="absolute top-0 inset-x-0 h-4 bg-rose-gold/20 rounded-t-3xl" />
            <span className="font-serif text-xs italic text-rose-romantic font-semibold">
              Happy Birthday Malek
            </span>
          </div>

          {/* Bottom Layer */}
          <div className="w-52 h-16 bg-gradient-to-r from-champagne-dark via-rose-soft to-rose-gold rounded-t-2xl border border-rose-gold/40 shadow-lg relative flex items-center justify-center">
            <div className="flex gap-2">
              <Heart className="w-4 h-4 text-rose-romantic fill-rose-romantic" />
              <Heart className="w-4 h-4 text-gold fill-gold" />
              <Heart className="w-4 h-4 text-rose-romantic fill-rose-romantic" />
            </div>
          </div>

          {/* Cake Stand */}
          <div className="w-60 h-3 bg-gradient-to-r from-gray-200 via-white to-gray-300 rounded-full shadow-md" />
        </div>

        {/* Blow Candles Button / Result */}
        {!isBlown ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBlowCandles}
            className="py-3.5 px-8 rounded-full bg-gradient-to-r from-rose-gold via-rose-romantic to-gold text-white font-medium shadow-luxury tracking-wide flex items-center gap-2"
          >
            <Flame className="w-4 h-4" /> Blow The Candles 🎂
          </motion.button>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="space-y-2 text-center"
          >
            <h3 className="font-serif text-2xl text-rose-romantic font-bold">
              Make a wish, Malek ❤️
            </h3>
            <p className="text-xs text-gray-500 font-sans">
              May all your deepest dreams and hopes come true!
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
