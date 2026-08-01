'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, RefreshCw } from 'lucide-react';
import { siteContent } from '@/data/content';

interface CinematicEndingProps {
  onRestart: () => void;
}

export default function CinematicEnding({ onRestart }: CinematicEndingProps) {
  return (
    <section className="relative min-h-screen py-20 px-4 bg-midnight-900 text-white flex flex-col items-center justify-center text-center overflow-hidden select-none">
      {/* Deep Space / Night Sky Glow & Fireflies */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-900/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-rose-900/40 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      {/* Floating Sky Lanterns Visual */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[10, 30, 50, 70, 85].map((left, i) => (
          <motion.div
            key={i}
            initial={{ y: '100vh', opacity: 0 }}
            animate={{
              y: '-20vh',
              opacity: [0, 0.8, 0.8, 0],
              x: [0, (i % 2 === 0 ? 30 : -30), 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 12 + i * 3,
              delay: i * 2.5,
              ease: 'linear',
            }}
            className="absolute w-8 h-12 rounded-t-lg bg-gradient-to-t from-amber-500/80 via-yellow-400/60 to-rose-400/40 blur-xs shadow-gold-glow flex flex-col items-center justify-end pb-1"
            style={{ left: `${left}%` }}
          >
            <div className="w-2 h-2 rounded-full bg-white animate-ping" />
          </motion.div>
        ))}
      </div>

      {/* Main Text Content */}
      <div className="relative z-10 max-w-xl space-y-10 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold/20 text-gold text-xs font-medium border border-gold/30">
            <Sparkles className="w-3.5 h-3.5" /> Cinematic Ending
          </span>
          <p className="text-gray-300 text-lg sm:text-xl font-serif italic">
            Thank you for being part of my life.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <p className="text-xl sm:text-2xl text-rose-soft font-serif italic">
            You make my world brighter every single day.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="space-y-4"
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl gold-text-gradient font-bold tracking-tight">
            Happy Birthday, {siteContent.name} ❤️
          </h2>
          <p className="text-gray-300 text-base sm:text-lg font-sans max-w-md mx-auto">
            I love you more than words can describe.
          </p>
        </motion.div>

        {/* Start Again Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.2 }}
          className="pt-6"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
            className="py-3.5 px-8 rounded-full bg-gradient-to-r from-rose-gold via-rose-romantic to-gold text-white font-medium shadow-gold-glow flex items-center gap-2 mx-auto"
          >
            <RefreshCw className="w-4 h-4" /> Start Again ✨
          </motion.button>
        </motion.div>

        <div className="pt-8 text-xs text-gray-500 font-sans flex items-center justify-center gap-1">
          <Heart className="w-3.5 h-3.5 text-rose-romantic fill-rose-romantic" />
          <span>Crafted with infinite love for Malek</span>
        </div>
      </div>
    </section>
  );
}
