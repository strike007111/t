'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Heart } from 'lucide-react';
import Image from 'next/image';
import { siteContent, PolaroidItem } from '@/data/content';

export default function PolaroidWall() {
  const [selectedPolaroid, setSelectedPolaroid] = useState<PolaroidItem | null>(null);

  return (
    <section id="polaroids" className="py-16 px-4 max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-4 mb-12"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-soft text-rose-romantic text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" /> Section 08
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-bold">
          Hanging Polaroid Wall
        </h2>
        <p className="text-gray-500 text-sm">Gentle snapshots hanging in time</p>
      </motion.div>

      {/* Hanging Line */}
      <div className="relative border-b-2 border-dashed border-rose-gold/40 mb-8 max-w-2xl mx-auto" />

      {/* Polaroids Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 px-2">
        {siteContent.polaroids.map((pol, index) => (
          <motion.div
            key={pol.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            style={{ rotate: `${pol.rotate}deg` }}
            className="animate-swing transform-gpu"
          >
            {/* Clothespin */}
            <div className="w-3 h-6 bg-gold-light border border-gold/40 mx-auto rounded-sm shadow-sm -mb-2 relative z-10" />

            {/* Polaroid Frame */}
            <motion.div
              whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedPolaroid(pol)}
              className="bg-white p-3 pt-3 pb-5 rounded-sm shadow-luxury cursor-pointer border border-gray-100 group transition-all"
            >
              <div className="relative h-44 sm:h-48 w-full rounded-sm overflow-hidden bg-rose-soft/20">
                <Image
                  src={pol.image}
                  alt={pol.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="mt-3 text-center">
                <p className="font-script text-base sm:text-lg text-gray-800 leading-tight">
                  {pol.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Enlarge Modal */}
      <AnimatePresence>
        {selectedPolaroid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={() => setSelectedPolaroid(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative bg-white p-4 pb-6 rounded-lg max-w-sm w-full shadow-2xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedPolaroid(null)}
                className="absolute top-2 right-2 p-1.5 text-gray-400 hover:text-gray-600 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-80 w-full rounded-sm overflow-hidden mt-6 mb-4">
                <Image
                  src={selectedPolaroid.image}
                  alt={selectedPolaroid.caption}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="font-script text-2xl text-gray-900 flex items-center justify-center gap-2">
                <Heart className="w-5 h-5 text-rose-romantic fill-rose-romantic" />
                {selectedPolaroid.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
