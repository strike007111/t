'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import SecretPasscode from '@/components/SecretPasscode';
import LoadingScreen from '@/components/LoadingScreen';
import HeroSection from '@/components/HeroSection';
import PersonalMessage from '@/components/PersonalMessage';
import ReasonsGenerator from '@/components/ReasonsGenerator';
import LoveCounter from '@/components/LoveCounter';
import MusicPlayer from '@/components/MusicPlayer';
import BackgroundParticles from '@/components/BackgroundParticles';
import TapHeartsEffect from '@/components/TapHeartsEffect';

// Dynamic lazy loading heavy canvas/animation sections
const PolaroidWall = dynamic(() => import('@/components/PolaroidWall'), { ssr: false });
const WishTree = dynamic(() => import('@/components/WishTree'), { ssr: false });
const SecretSurprise = dynamic(() => import('@/components/SecretSurprise'), { ssr: false });
const BirthdayCake = dynamic(() => import('@/components/BirthdayCake'), { ssr: false });
const CinematicEnding = dynamic(() => import('@/components/CinematicEnding'), { ssr: false });

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleUnlock = () => {
    setIsUnlocked(true);
    setIsLoading(true);
  };

  const handleBeginStory = () => {
    const messageElement = document.getElementById('personal-message');
    if (messageElement) {
      messageElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRestart = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      {/* 1. Secret Access Passcode Screen */}
      {!isUnlocked && (
        <SecretPasscode onUnlock={handleUnlock} />
      )}

      {/* 2. Loading Screen */}
      {isUnlocked && isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* Main Website Experience */}
      {isUnlocked && !isLoading && (
        <div className="relative z-10 space-y-12 sm:space-y-20 pb-12">
          {/* Device Optimized Background Sparkles & Tap Hearts */}
          <BackgroundParticles />
          <TapHeartsEffect />

          {/* Floating Glass Ambient Music Player */}
          <MusicPlayer />

          {/* Home Hero Section */}
          <HeroSection onBegin={handleBeginStory} />

          {/* Personal Message Envelope */}
          <PersonalMessage />

          {/* 10 Reasons I Love You Generator */}
          <ReasonsGenerator />

          {/* Live Love Counter (Counting from 20 March 2026) */}
          <LoveCounter />

          {/* Polaroid Wall */}
          <PolaroidWall />

          {/* Wish Tree */}
          <WishTree />

          {/* Hidden Secret Surprise */}
          <SecretSurprise />

          {/* Birthday Cake */}
          <BirthdayCake />

          {/* Final Section: Cinematic Night Sky Ending */}
          <CinematicEnding onRestart={handleRestart} />
        </div>
      )}
    </main>
  );
}
