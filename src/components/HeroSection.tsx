'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ChevronDown } from 'lucide-react';
import { siteContent } from '@/data/content';

interface HeroSectionProps {
  onBegin: () => void;
}

export default function HeroSection({ onBegin }: HeroSectionProps) {
  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-4 py-12 select-none overflow-hidden">
      {/* Soft background glow circles */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-rose-soft/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-light/30 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 max-w-lg space-y-6"
      >
        {/* Floating Tag */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-gold/30 text-rose-romantic text-xs md:text-sm font-medium shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-gold" />
          <span>Made Exclusively For You</span>
          <Heart className="w-3.5 h-3.5 fill-rose-romantic text-rose-romantic" />
        </motion.div>

        {/* Title */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-gray-900 font-bold leading-tight tracking-tight">
          🎂 Happy Birthday,{' '}
          <span className="rose-text-gradient block mt-1">{siteContent.name} ❤️</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-base sm:text-lg font-sans leading-relaxed max-w-md mx-auto italic font-light">
          &ldquo;{siteContent.heroSubtitle}&rdquo;
        </p>

        {/* CTA Button */}
        <div className="pt-4">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(212, 175, 55, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onBegin}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-gold via-rose-romantic to-gold text-white font-medium text-base shadow-luxury tracking-wide transition-all duration-300"
          >
            <span>{siteContent.heroCta}</span>
            <Heart className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
          </motion.button>
        </div>
      </motion.div>

      {/* Downward Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer text-gray-400 hover:text-rose-gold transition-colors"
        onClick={onBegin}
      >
        <ChevronDown className="w-7 h-7" />
      </motion.div>
    </section>
  );
}
