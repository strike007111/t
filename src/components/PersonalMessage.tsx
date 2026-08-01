'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Sparkles, X } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function PersonalMessage() {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const fullText = siteContent.letterBody;

  useEffect(() => {
    if (!isOpen) {
      setDisplayedText('');
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [isOpen, fullText]);

  return (
    <section id="personal-message" className="py-16 px-4 max-w-xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-4 mb-8"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-soft text-rose-romantic text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" /> Section 01
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold">
          A Special Message For You
        </h2>
        <p className="text-gray-500 text-sm">Tap the envelope to unseal your birthday letter</p>
      </motion.div>

      {/* Interactive Envelope Container */}
      <div className="relative flex justify-center">
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setIsOpen(true)}
          className="cursor-pointer glass-panel p-8 rounded-3xl w-full max-w-md border border-rose-gold/40 shadow-luxury group transition-all"
        >
          <div className="relative mx-auto w-24 h-24 mb-4 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-rose-gold to-gold/40 flex items-center justify-center shadow-md group-hover:rotate-6 transition-transform">
              <Mail className="w-10 h-10 text-rose-romantic" />
            </div>
            <div className="absolute -top-1 -right-1">
              <Heart className="w-6 h-6 text-rose-romantic fill-rose-romantic animate-pulse" />
            </div>
          </div>

          <h3 className="font-serif text-xl text-gray-800 font-semibold mb-1">
            {siteContent.letterTitle}
          </h3>
          <p className="text-xs text-rose-romantic font-medium">Tap to open letter ✨</p>
        </motion.div>
      </div>

      {/* Letter Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md overflow-y-auto"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative glass-card p-6 sm:p-8 rounded-3xl max-w-lg w-full text-left border border-gold/30 shadow-luxury my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-rose-soft transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-4 text-rose-romantic">
                <Heart className="w-5 h-5 fill-rose-romantic" />
                <span className="font-serif italic font-semibold text-lg">For Malek</span>
              </div>

              {/* Handwritten Live Text */}
              <div className="font-script text-xl sm:text-2xl text-gray-800 leading-relaxed whitespace-pre-line min-h-[220px]">
                {displayedText}
                <span className="animate-ping text-rose-gold">|</span>
              </div>

              <div className="mt-8 pt-4 border-t border-rose-gold/20 flex items-center justify-between text-xs text-gray-500 font-sans">
                <span className="italic">Made with all my love ❤️</span>
                <span className="text-rose-gold">Forever & Always</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
