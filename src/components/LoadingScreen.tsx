'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { siteContent } from '@/data/content';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [typedName, setTypedName] = useState('');
  const [showHeart, setShowHeart] = useState(false);
  const targetName = siteContent.name;

  useEffect(() => {
    // Letter-by-letter typing animation using slice to avoid stale closure
    let currentIndex = 0;
    const typingTimer = setInterval(() => {
      currentIndex += 1;
      setTypedName(targetName.slice(0, currentIndex));
      if (currentIndex >= targetName.length) {
        clearInterval(typingTimer);
        setTimeout(() => setShowHeart(true), 300);
        setTimeout(() => onComplete(), 2400);
      }
    }, 280);

    return () => clearInterval(typingTimer);
  }, [targetName, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center p-6 romantic-bg select-none"
    >
      <div className="text-center space-y-6 max-w-sm">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-rose-gold text-sm md:text-base font-sans tracking-widest uppercase font-medium"
        >
          For Someone Very Special...
        </motion.p>

        <div className="min-h-[70px] flex items-center justify-center">
          <h1 className="font-serif text-5xl md:text-6xl gold-text-gradient font-bold tracking-wider">
            {typedName}
            <span className="animate-pulse text-gold">|</span>
          </h1>
        </div>

        <AnimatePresence>
          {showHeart && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: 1 }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 200 }}
              className="flex justify-center pt-2"
            >
              <div className="relative">
                <Heart className="w-12 h-12 text-rose-romantic fill-rose-romantic animate-pulse-glow" />
                <div className="absolute inset-0 bg-rose-gold/40 rounded-full blur-xl animate-ping" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
