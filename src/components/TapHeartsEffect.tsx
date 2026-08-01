'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TapHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  color: string;
}

export default function TapHeartsEffect() {
  const [hearts, setHearts] = useState<TapHeart[]>([]);

  useEffect(() => {
    const heartColors = ['#E8A598', '#D4AF37', '#C85265', '#FBE4E8', '#E56B6F'];

    const handleTap = (e: MouseEvent | TouchEvent) => {
      // Avoid spawning hearts if tapping an interactive button or input
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'BUTTON' || target.closest('button')) {
        // still spawn a subtle micro heart
      }

      let clientX = 0;
      let clientY = 0;

      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = (e as MouseEvent).clientX;
        clientY = (e as MouseEvent).clientY;
      } else {
        return;
      }

      const newHeart: TapHeart = {
        id: Date.now() + Math.random(),
        x: clientX,
        y: clientY,
        size: Math.floor(Math.random() * 16) + 16,
        rotation: (Math.random() - 0.5) * 35,
        color: heartColors[Math.floor(Math.random() * heartColors.length)],
      };

      setHearts((prev) => [...prev.slice(-12), newHeart]);
    };

    window.addEventListener('click', handleTap);
    window.addEventListener('touchstart', handleTap, { passive: true });

    return () => {
      window.removeEventListener('click', handleTap);
      window.removeEventListener('touchstart', handleTap);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 1, scale: 0.4, x: h.x - 12, y: h.y - 12, rotate: h.rotation }}
            animate={{
              opacity: 0,
              scale: 1.4,
              y: h.y - 80,
              x: h.x + (Math.random() - 0.5) * 40,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute select-none font-sans"
            style={{ color: h.color, fontSize: `${h.size}px` }}
            onAnimationComplete={() => {
              setHearts((prev) => prev.filter((item) => item.id !== h.id));
            }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
