'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Play, Pause, Volume2, VolumeX, Sparkles, ChevronDown } from 'lucide-react';
import { siteContent } from '@/data/content';
import { audioEngine } from '@/utils/audio';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [volume, setVolume] = useState(siteContent.music.defaultVolume);

  useEffect(() => {
    audioEngine.init(siteContent.music.audioUrl, siteContent.music.defaultVolume);
    // Reflect playback if music already started on unlock
    setIsPlaying(audioEngine.getIsPlaying());
  }, []);

  const togglePlay = () => {
    const newState = audioEngine.togglePlay();
    setIsPlaying(newState);
  };

  const toggleMute = () => {
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    audioEngine.setVolume(newVol);
    if (newVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 select-none">
      <AnimatePresence>
        {isExpanded ? (
          /* Expanded Music Card */
          <motion.div
            key="expanded-player"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="glass-panel p-4 rounded-3xl w-72 shadow-luxury border border-rose-gold/30"
          >
            <div className="flex items-center justify-between mb-3 border-b border-rose-gold/20 pb-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-full bg-rose-soft text-rose-romantic">
                  <Music className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-800 line-clamp-1">
                    {siteContent.music.trackTitle}
                  </h4>
                  <p className="text-[10px] text-gray-500">{siteContent.music.artist}</p>
                </div>
              </div>

              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-rose-soft/50 transition-colors"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-rose-gold to-gold text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <div className="flex-1 flex items-center gap-2">
                <button onClick={toggleMute} className="text-gray-500 hover:text-rose-romantic">
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-gray-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-rose-gold" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="0.5"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-full accent-rose-gold h-1 bg-rose-soft rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </motion.div>
        ) : (
          /* Minimized Floating Glass Pill Button */
          <motion.button
            key="minimized-player"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(true)}
            className="glass-panel p-3 rounded-full shadow-luxury flex items-center gap-2.5 border border-rose-gold/40 hover:border-gold transition-all"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-rose-soft text-rose-romantic">
              <Music className={`w-4 h-4 ${isPlaying ? 'animate-bounce' : ''}`} />
              {isPlaying && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-gold animate-ping" />
              )}
            </div>

            <span className="text-xs font-medium text-gray-700 pr-1 hidden sm:inline">
              {isPlaying ? 'Playing Romantic Sound...' : 'Background Music'}
            </span>

            <Sparkles className="w-3.5 h-3.5 text-gold" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
