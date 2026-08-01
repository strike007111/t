'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Clock } from 'lucide-react';
import { siteContent } from '@/data/content';

interface TimeElapsed {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function LoveCounter() {
  const [timeElapsed, setTimeElapsed] = useState<TimeElapsed>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const startDate = new Date(siteContent.relationshipStartDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = Math.max(0, now - startDate);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeElapsed({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="counter" className="py-16 px-4 max-w-xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-4 mb-10"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-soft text-rose-romantic text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" /> Love Counter
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold">
          Time Spent In Love
        </h2>
        <p className="text-gray-500 text-sm">Every second since our story began</p>
      </motion.div>

      {/* Counter Grid */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-rose-gold/30 shadow-luxury space-y-6 text-center">
        <div className="flex items-center justify-center gap-2 text-rose-romantic text-xs font-medium">
          <Clock className="w-4 h-4" />
          <span>Counting since March 20, 2026</span>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {[
            { label: 'Days', value: timeElapsed.days },
            { label: 'Hours', value: timeElapsed.hours },
            { label: 'Minutes', value: timeElapsed.minutes },
            { label: 'Seconds', value: timeElapsed.seconds },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/80 p-3 sm:p-4 rounded-2xl border border-gold/20 shadow-sm flex flex-col items-center justify-center"
            >
              <span className="font-serif text-2xl sm:text-4xl text-gray-900 font-bold gold-text-gradient">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs text-gray-500 font-sans mt-1 uppercase tracking-wider">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="pt-2 flex items-center justify-center gap-1.5 text-xs text-rose-romantic font-serif italic">
          <Heart className="w-3.5 h-3.5 fill-rose-romantic animate-pulse" />
          <span>...and counting forever with you</span>
        </div>
      </div>
    </section>
  );
}
