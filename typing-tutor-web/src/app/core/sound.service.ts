import { Injectable } from '@angular/core';

// Lightweight HTML5-audio replacement for the desktop app's SoundManager.cs / GameSounds.cs.
// The original's "spoken instruction" feature (sequenced wav playback with blocking Thread.Sleep
// between clips) doesn't have a browser equivalent worth replicating as-is; this covers the
// simple event-driven sound effects (correct/error/victory), which is what most of the app used.
@Injectable({ providedIn: 'root' })
export class SoundService {
  private cache = new Map<string, HTMLAudioElement>();

  private get(path: string): HTMLAudioElement {
    let audio = this.cache.get(path);
    if (!audio) {
      audio = new Audio(path);
      this.cache.set(path, audio);
    }
    return audio;
  }

  play(path: string): void {
    const audio = this.get(path).cloneNode(true) as HTMLAudioElement;
    audio.play().catch(() => {
      // Autoplay can be blocked before the first user gesture; ignore.
    });
  }

  playHit(): void {
    this.play('assets/sound/bubble/hit.wav');
  }

  playError(): void {
    this.play('assets/sound/bubble/error.wav');
  }

  playVictory(): void {
    this.play('assets/sound/Good%20.mp3');
  }
}
