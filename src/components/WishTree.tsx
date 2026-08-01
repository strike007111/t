'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Leaf, X } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function WishTree() {
  const [activeWish, setActiveWish] = useState<string | null>(null);

  return (
    <section id="wish-tree" className="py-16 px-4 max-w-3xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-4 mb-10"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-soft text-rose-romantic text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" /> Section 10
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold">
          The Birthday Wish Tree 🌳
        </h2>
        <p className="text-gray-500 text-sm">Tap the swaying leaves to reveal a birthday blessing</p>
      </motion.div>

      {/* Interactive Tree Visual */}
      <div className="relative glass-panel p-8 rounded-3xl border border-rose-gold/30 shadow-luxury overflow-hidden">
        {/* Tree Trunk SVG & Leaves */}
        <div className="relative h-64 sm:h-72 w-full flex items-end justify-center">
          {/* Tree Canopy Leaves Grid */}
          <div className="absolute top-4 inset-x-4 sm:inset-x-12 grid grid-cols-3 gap-3 z-10">
            {siteContent.wishes.map((wish, idx) => (
              <motion.button
                key={idx}
                animate={{
                  rotate: [idx % 2 === 0 ? -4 : 4, idx % 2 === 0 ? 4 : -4],
                  y: [0, -5, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + idx * 0.4,
                  ease: 'easeInOut',
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveWish(wish)}
                className="p-3 sm:p-4 rounded-2xl bg-gradient-to-tr from-rose-soft via-white to-champagne-light border border-rose-gold/30 shadow-md flex items-center justify-center gap-2 group hover:border-gold"
              >
                <Leaf className="w-5 h-5 text-emerald-600 group-hover:rotate-45 transition-transform" />
                <span className="text-xs font-medium text-gray-700 hidden sm:inline">
                  Wish #{idx + 1}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Stylized Tree Trunk SVG */}
          <svg className="w-32 h-40 text-amber-900/40" viewBox="0 0 100 120" fill="currentColor">
            <path d="M45,120 L55,120 L58,70 Q65,40 85,20 L75,15 Q55,35 50,60 Q45,35 25,15 L15,20 Q35,40 42,70 Z" />
          </svg>
        </div>
      </div>

      {/* Wish Reveal Modal */}
      <AnimatePresence>
        {activeWish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
            onClick={() => setActiveWish(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              className="relative glass-card p-8 rounded-3xl max-w-md w-full text-center border border-gold/30 shadow-luxury"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveWish(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-rose-soft"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Leaf className="w-7 h-7" />
              </div>

              <h3 className="font-serif text-xl text-gray-900 font-bold mb-3">
                A Birthday Wish For Malek
              </h3>

              <p className="font-script text-2xl text-gray-800 leading-relaxed mb-6">
                &ldquo;{activeWish}&rdquo;
              </p>

              <div className="flex items-center justify-center gap-1.5 text-xs text-rose-romantic font-serif italic">
                <Heart className="w-4 h-4 fill-rose-romantic" />
                <span>With all my love</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
