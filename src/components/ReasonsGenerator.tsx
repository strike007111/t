'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, RefreshCw, LayoutGrid } from 'lucide-react';
import { siteContent, LoveReason } from '@/data/content';

export default function ReasonsGenerator() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentReasonIndex, setCurrentReasonIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'generator' | 'grid'>('generator');
  const [isFlipping, setIsFlipping] = useState<boolean>(false);

  const filteredReasons = selectedCategory === 'all'
    ? siteContent.reasons
    : siteContent.reasons.filter((r) => r.category === selectedCategory);

  const currentReason: LoveReason = filteredReasons[currentReasonIndex % filteredReasons.length] || siteContent.reasons[0];

  const handleNextReason = () => {
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentReasonIndex((prev) => (prev + 1) % filteredReasons.length);
      setIsFlipping(false);
    }, 200);
  };

  const handleRandomReason = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const randomIdx = Math.floor(Math.random() * filteredReasons.length);
      setCurrentReasonIndex(randomIdx);
      setIsFlipping(false);
    }, 200);
  };

  return (
    <section id="reasons" className="py-16 px-4 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-4 mb-8"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-soft text-rose-romantic text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" /> 10 Reasons
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold">
          10 Reasons I Love You ❤️
        </h2>
        <p className="text-gray-500 text-sm">Tap the card or button below to read each reason</p>
      </motion.div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8 select-none">
        {[
          { id: 'all', label: 'All 10 Reasons' },
          { id: 'special-qualities', label: 'Why You Are Special' },
          { id: 'little-things', label: 'Little Things' },
          { id: 'memories', label: 'Our Memories' },
          { id: 'future', label: 'Future & Belonging' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setSelectedCategory(tab.id);
              setCurrentReasonIndex(0);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              selectedCategory === tab.id
                ? 'bg-gradient-to-r from-rose-gold to-gold text-white shadow-md'
                : 'bg-white/80 text-gray-600 hover:bg-rose-soft border border-rose-gold/20'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Mode Switcher */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex p-1 rounded-full bg-rose-soft/50 border border-rose-gold/20 text-xs">
          <button
            onClick={() => setViewMode('generator')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full transition-colors ${
              viewMode === 'generator' ? 'bg-white text-rose-romantic font-semibold shadow-sm' : 'text-gray-500'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" /> Card Reveal
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full transition-colors ${
              viewMode === 'grid' ? 'bg-white text-rose-romantic font-semibold shadow-sm' : 'text-gray-500'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> View All 10 Reasons
          </button>
        </div>
      </div>

      {/* Main Interactive Card Generator */}
      {viewMode === 'generator' ? (
        <div className="flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReason.id}
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={handleNextReason}
              className="cursor-pointer glass-panel p-8 sm:p-10 rounded-3xl w-full max-w-lg min-h-[280px] flex flex-col justify-between text-center border border-rose-gold/30 shadow-luxury hover:border-gold transition-all relative overflow-hidden group select-none"
            >
              {/* Card Number Badge */}
              <div className="flex items-center justify-between text-xs text-rose-romantic font-medium">
                <span className="bg-rose-soft px-3 py-1 rounded-full border border-rose-gold/20 font-serif font-bold">
                  Reason #{currentReason.id} of 10
                </span>
                <Heart className="w-5 h-5 text-rose-romantic fill-rose-soft group-hover:scale-125 transition-transform" />
              </div>

              {/* Reason Text */}
              <div className="my-6">
                <p className="font-serif text-lg sm:text-xl text-gray-800 leading-relaxed font-semibold">
                  &ldquo;{currentReason.reason}&rdquo;
                </p>
              </div>

              {/* Card Footer */}
              <div className="text-xs text-gray-400 font-sans italic flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-gold" /> Tap card for next reason
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRandomReason}
              className="py-3 px-6 rounded-full bg-gradient-to-r from-rose-gold via-rose-romantic to-gold text-white text-sm font-medium shadow-luxury flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isFlipping ? 'animate-spin' : ''}`} />
              Give Me Another Reason ❤️
            </motion.button>
          </div>
        </div>
      ) : (
        /* Full Grid View of 10 Reasons */
        <div className="space-y-4">
          {filteredReasons.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 rounded-3xl border border-rose-gold/20 shadow-sm flex items-start gap-4"
            >
              <span className="font-serif text-base font-bold text-gold bg-rose-soft px-3 py-1.5 rounded-xl shrink-0">
                #{item.id}
              </span>
              <p className="text-sm sm:text-base text-gray-800 leading-relaxed font-serif font-medium">
                {item.reason}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
