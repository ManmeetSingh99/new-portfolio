const SOUNDS = {
  keypress: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  execute: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  error: 'https://assets.mixkit.co/active_storage/sfx/2573/2573-preview.mp3',
  glitch: 'https://assets.mixkit.co/active_storage/sfx/2558/2558-preview.mp3',
  ui: 'https://assets.mixkit.co/active_storage/sfx/2567/2567-preview.mp3',
  boot: 'https://assets.mixkit.co/active_storage/sfx/2561/2561-preview.mp3'
};

class AudioService {
  private audios: Map<string, HTMLAudioElement> = new Map();
  private enabled: boolean = true;

  constructor() {
    if (typeof window !== 'undefined') {
      Object.entries(SOUNDS).forEach(([key, url]) => {
        const audio = new Audio(url);
        audio.preload = 'auto';
        this.audios.set(key, audio);
      });
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  play(soundName: keyof typeof SOUNDS, volume: number = 0.4) {
    if (!this.enabled) return;

    const audio = this.audios.get(soundName);
    if (audio) {
      // Clone to allow overlapping sounds
      const clone = audio.cloneNode() as HTMLAudioElement;
      clone.volume = volume;
      clone.play().catch(() => {
        // Ignore autoplay errors
      });
    }
  }
}

export const audioService = new AudioService();
