/**
 * Background music controller using the user's uploaded royal classical track
 * (`/audio/invitation-music.mp3`).
 *
 * - Loops seamlessly across the entire website once the visitor opens the invitation.
 * - Starts ONLY after explicit user interaction (browser autoplay compliant).
 * - Smoothly ramps volume on start and mute/unmute.
 */

class AmbientWeddingMusic {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.targetVolume = 0.55;
    this.fadeInterval = null;
  }

  init() {
    if (this.audio) return;
    const audio = new Audio('/audio/invitation-music.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    this.audio = audio;
  }

  fadeTo(target, durationMs = 600) {
    if (!this.audio) return;
    if (this.fadeInterval) {
      window.clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }

    const startVol = this.audio.volume;
    const diff = target - startVol;
    if (Math.abs(diff) < 0.01) {
      this.audio.volume = target;
      return;
    }

    const steps = 15;
    const stepTime = Math.max(20, Math.floor(durationMs / steps));
    let currentStep = 0;

    this.fadeInterval = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      if (this.audio) {
        this.audio.volume = Math.max(0, Math.min(1, startVol + diff * progress));
      }
      if (progress >= 1) {
        window.clearInterval(this.fadeInterval);
        this.fadeInterval = null;
      }
    }, stepTime);
  }

  async start() {
    try {
      this.init();
      if (!this.audio) return false;
      this.audio.muted = false;
      await this.audio.play();
      this.isPlaying = true;
      this.isMuted = false;
      this.fadeTo(this.targetVolume, 900);
      return true;
    } catch {
      return false;
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!this.audio) return;
    if (muted) {
      this.audio.muted = true;
    } else {
      this.audio.muted = false;
      if (this.audio.paused) {
        this.audio.play().catch(() => {});
      }
      this.fadeTo(this.targetVolume, 450);
    }
  }

  async toggle() {
    if (!this.isPlaying) {
      const ok = await this.start();
      return !ok;
    }
    const nextMuted = !this.isMuted;
    this.setMuted(nextMuted);
    return nextMuted;
  }

  destroy() {
    if (this.fadeInterval) {
      window.clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
    this.isPlaying = false;
  }
}

export const ambientMusic = new AmbientWeddingMusic();
