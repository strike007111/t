export interface LoveReason {
  id: number;
  reason: string;
  category: 'little-things' | 'memories' | 'special-qualities' | 'future';
  icon?: string;
}

export interface PolaroidItem {
  id: number;
  caption: string;
  image: string;
  rotate: number;
}

export interface WishLeaf {
  id: number;
  wish: string;
}

export interface DreamStar {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface OpenWhenEnvelope {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
  message: string;
}

export const siteContent = {
  // Personal Info & Secret Passcode
  name: "Malek",
  passcode: "dedication for chahed", // Custom secret passcode requested
  passcodeHint: "dedication for chahed ❤️",
  
  // Hero & Subtitles
  heroTitle: "🎂 Happy Birthday, Malek ❤️",
  heroSubtitle: "This little world was created only for you.",
  heroCta: "Begin Our Story",

  // Relationship Start Date for Live Counter (20 March 2026)
  relationshipStartDate: "2026-03-20T00:00:00",

  // Personal Letter
  letterTitle: "A Handwritten Birthday Note",
  letterBody: `My Dearest Malek,

From the moment you came into my life, everything became warmer, brighter, and infinitely sweeter. Your laugh is my favorite melody, your eyes carry my favorite constellation, and your kindness inspires me every single day.

On this special birthday, I wanted to build you a private haven—a world crafted line by line, detail by detail, to show you how deeply you are loved. No words or websites could ever fully capture how much you mean to me, but I hope this brings a glowing smile to your face.

Thank you for being my anchor, my joy, and my best friend.

Made with all my love. ❤️`,

  // Romantic Ambient Music System
  music: {
    trackTitle: "River Flows in You",
    artist: "Yiruma – Piano Instrumental",
    // Local piano instrumental (loops softly in the background)
    audioUrl: "/music/river-flows-in-you.mp3",
    defaultVolume: 0.22, // Soft romantic volume
    autoplayOnInteraction: true,
  },

  // Polaroid Wall Photos (Section 08) — images from /img
  polaroids: [
    { id: 1, caption: "Your gentle laugh ❤️", image: "/img/polaroid-1.png", rotate: -4 },
    { id: 2, caption: "Unforgettable sunset walk 🌅", image: "/img/polaroid-2.png", rotate: 3 },
    { id: 3, caption: "Pure joy & sweet coffee ☕", image: "/img/polaroid-3.png", rotate: -2 },
    { id: 4, caption: "My forever favorite person ✨", image: "/img/polaroid-4.png", rotate: 5 },
  ] as PolaroidItem[],

  // Wish Tree Leaves
  wishes: [
    "May your year be filled with endless smiles and gentle peace.",
    "May all your wildest dreams come true effortless and smoothly.",
    "May you always feel as deeply loved and valued as you truly are.",
    "May health, joy, and warmth surround you every single day.",
    "May our hearts remain inseparable through every adventure.",
    "May your laugh light up every room you walk into."
  ],

  // 10 Heartfelt Reasons I Love You
  reasons: [
    {
      id: 1,
      reason: "Because you make ordinary moments feel special. Even the simplest conversations, laughs, or little moments become memories when they are with you.",
      category: "memories"
    },
    {
      id: 2,
      reason: "Because your smile has a way of making my hardest days lighter. Seeing you happy gives me a kind of peace that is difficult to explain.",
      category: "special-qualities"
    },
    {
      id: 3,
      reason: "Because I can be myself around you. With you, I don't feel the need to pretend. I can share my thoughts, my dreams, and even my weaknesses.",
      category: "special-qualities"
    },
    {
      id: 4,
      reason: "Because you bring a warmth into my life that I didn't know I needed. You made my days brighter just by being part of them.",
      category: "little-things"
    },
    {
      id: 5,
      reason: "Because of the little things you do that you probably don't even notice. The way you talk, laugh, care, and show affection are things I secretly treasure.",
      category: "little-things"
    },
    {
      id: 6,
      reason: "Because you make me want to become a better person. Loving you motivates me to grow, improve, and build a better future.",
      category: "future"
    },
    {
      id: 7,
      reason: "Because your presence feels like home. No matter where I am, talking to you gives me a feeling of comfort and belonging.",
      category: "special-qualities"
    },
    {
      id: 8,
      reason: "Because you understand parts of me that I don't always know how to explain. You listen, you care, and you make me feel seen.",
      category: "special-qualities"
    },
    {
      id: 9,
      reason: "Because every memory with you becomes one of my favorites. Whether it is a big moment or a small conversation, I love the moments we create together.",
      category: "memories"
    },
    {
      id: 10,
      reason: "Because you are Malek, and there is no one else like you. I don't love you for one single thing; I love the person you are, the way you make me feel, and the happiness you bring into my life.",
      category: "future"
    }
  ] as LoveReason[]
};
