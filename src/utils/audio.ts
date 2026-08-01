class AudioEngine {
  private audio: HTMLAudioElement | null = null;
  private audioContext: AudioContext | null = null;
  private synthInterval: NodeJS.Timeout | null = null;
  private isMuted: boolean = false;
  private targetVolume: number = 0.18;
  private isPlaying: boolean = false;
  private isSynthFallback: boolean = false;

  public init(audioUrl: string, defaultVolume: number = 0.18) {
    if (typeof window === 'undefined') return;
    this.targetVolume = defaultVolume;

    // Keep the existing element if already initialized (avoid restarting playback)
    if (this.audio) {
      return;
    }

    try {
      this.audio = new Audio(audioUrl);
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = 0; // Start at 0 for fade-in
      
      // If native audio fails to load, mark fallback
      this.audio.addEventListener('error', () => {
        console.warn('Native audio failed to load, initializing Web Audio synth fallback.');
        this.isSynthFallback = true;
      });
    } catch (e) {
      this.isSynthFallback = true;
    }
  }

  public async startWithFadeIn(): Promise<boolean> {
    if (this.isPlaying) return true;
    this.isPlaying = true;

    if (this.audio && !this.isSynthFallback) {
      try {
        await this.audio.play();
        this.fadeIn();
        return true;
      } catch (err) {
        console.warn('Autoplay blocked or failed, switching to synth ambient engine', err);
        this.startSynthAmbient();
        return true;
      }
    } else {
      this.startSynthAmbient();
      return true;
    }
  }

  private fadeIn() {
    if (!this.audio) return;
    let currentVol = 0;
    const step = this.targetVolume / 25;
    const interval = setInterval(() => {
      if (!this.audio || this.isMuted) {
        clearInterval(interval);
        return;
      }
      currentVol = Math.min(this.targetVolume, currentVol + step);
      this.audio.volume = currentVol;
      if (currentVol >= this.targetVolume) {
        clearInterval(interval);
      }
    }, 100);
  }

  public togglePlay(): boolean {
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.startWithFadeIn();
      return true;
    }
  }

  public pause() {
    this.isPlaying = false;
    if (this.audio && !this.isSynthFallback) {
      this.audio.pause();
    }
    if (this.synthInterval) {
      clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
  }

  public setVolume(vol: number) {
    this.targetVolume = vol;
    if (this.audio) {
      this.audio.volume = this.isMuted ? 0 : vol;
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.audio) {
      this.audio.volume = this.isMuted ? 0 : this.targetVolume;
    }
    return this.isMuted;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  // Web Audio API Ambient Synth Generator Fallback
  private startSynthAmbient() {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      
      this.audioContext = new AudioCtx();
      if (this.audioContext.state === 'suspended') {
        this.audioContext.resume();
      }

      // Warm acoustic ambient piano chord progression (Cmaj7 -> Am7 -> Fmaj7 -> G)
      const chords = [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 349.23], // Fmaj7
        [196.00, 246.94, 293.66, 392.00]  // G7
      ];

      let chordIdx = 0;
      const playChord = () => {
        if (!this.audioContext || !this.isPlaying || this.isMuted) return;
        const currentChord = chords[chordIdx % chords.length];
        chordIdx++;

        currentChord.forEach((freq, i) => {
          if (!this.audioContext) return;
          const osc = this.audioContext.createOscillator();
          const gain = this.audioContext.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);

          // Soft bell/piano envelope
          const now = this.audioContext.currentTime;
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.03 * (this.targetVolume / 0.18), now + 0.8 + i * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

          osc.connect(gain);
          gain.connect(this.audioContext.destination);

          osc.start(now + i * 0.15);
          osc.stop(now + 4.8);
        });
      };

      playChord();
      this.synthInterval = setInterval(playChord, 5000);
    } catch (err) {
      console.warn('Synth ambient generation failed:', err);
    }
  }
}

export const audioEngine = new AudioEngine();
