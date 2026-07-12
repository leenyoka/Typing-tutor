import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';
import { SoundService } from '../../core/sound.service';

interface FallingWord {
  id: number;
  text: string;
  typed: number;
  x: number;
  y: number;
}

const SCORE_INCREASE = 3;
const SCORE_DECREASE = 10;
const LIVES = 5;
const SPAWN_MS = 1800;
const SPEED_UP_EVERY_MS = 30_000;

// Falling-word typing game, ported in spirit from WordTris.xaml.cs / ManageMe.cs / WordTrisScores.cs.
// The original's mechanics (score +3/word, -10/miss, speed ramps up every 30s) are kept; the
// WPF-specific fixed 12-row grid movement (MyStateTris.cs) is replaced with free-position falling,
// which is the natural equivalent in a web canvas/DOM layout.
@Component({
  selector: 'app-wordtris',
  standalone: true,
  templateUrl: './wordtris.component.html',
  styleUrl: './wordtris.component.scss',
})
export class WordTrisComponent implements OnInit, OnDestroy {
  private wordBank: string[] = [];
  private nextId = 0;
  private fallSpeed = 0.6; // px per tick
  private rafHandle = 0;
  private spawnHandle: ReturnType<typeof setInterval> | undefined;
  private speedUpHandle: ReturnType<typeof setInterval> | undefined;
  private lastTick = 0;

  readonly words = signal<FallingWord[]>([]);
  readonly score = signal(0);
  readonly lives = signal(LIVES);
  readonly typedText = signal('');
  readonly gameOver = signal(false);
  readonly completedWords = signal(0);
  readonly loading = signal(true);

  constructor(private http: HttpClient, private router: Router, private sound: SoundService) {}

  async ngOnInit(): Promise<void> {
    const raw = await firstValueFrom(this.http.get('assets/lessons/words.txt', { responseType: 'text' }));
    // words.txt uses '#' as the word delimiter (see ManageMe.cs: mywords.Split('#')), not whitespace.
    this.wordBank = (raw ?? '')
      .split('#')
      .map((w) => w.trim().toLowerCase())
      .filter((w) => w.length >= 2 && w.length <= 10 && /^[a-z]+$/.test(w));
    if (this.wordBank.length === 0) this.wordBank = ['type', 'code', 'word', 'game', 'fast'];

    this.loading.set(false);
    this.spawnHandle = setInterval(() => this.spawnWord(), SPAWN_MS);
    this.speedUpHandle = setInterval(() => (this.fallSpeed += 0.15), SPEED_UP_EVERY_MS);
    this.lastTick = performance.now();
    this.rafHandle = requestAnimationFrame((t) => this.tick(t));
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafHandle);
    clearInterval(this.spawnHandle);
    clearInterval(this.speedUpHandle);
  }

  private spawnWord(): void {
    if (this.gameOver()) return;
    const text = this.wordBank[Math.floor(Math.random() * this.wordBank.length)];
    const x = 5 + Math.random() * 80;
    this.words.update((ws) => [...ws, { id: this.nextId++, text, typed: 0, x, y: 0 }]);
  }

  private tick(now: number): void {
    if (this.gameOver()) return;
    // Clamp: a backgrounded/throttled tab can pause rAF for a long stretch, and a huge delta on
    // the frame it resumes would otherwise fast-forward every word straight to the bottom.
    const delta = Math.min(now - this.lastTick, 100);
    this.lastTick = now;

    const missed: FallingWord[] = [];
    this.words.update((ws) =>
      ws
        .map((w) => ({ ...w, y: w.y + this.fallSpeed * (delta / 16) }))
        .filter((w) => {
          if (w.y >= 92) {
            missed.push(w);
            return false;
          }
          return true;
        }),
    );

    if (missed.length > 0) {
      this.sound.playError();
      this.score.update((s) => Math.max(0, s - SCORE_DECREASE * missed.length));
      this.lives.update((l) => Math.max(0, l - missed.length));
      if (this.lives() <= 0) this.endGame();
    }

    this.rafHandle = requestAnimationFrame((t) => this.tick(t));
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.gameOver() || this.loading()) return;
    if (event.key === 'Backspace') {
      this.typedText.update((t) => t.slice(0, -1));
      return;
    }
    if (event.key.length !== 1) return;
    const attempt = this.typedText() + event.key.toLowerCase();

    const target = this.words().find((w) => w.text.startsWith(attempt));
    if (target) {
      this.typedText.set(attempt);
      if (attempt === target.text) {
        this.words.update((ws) => ws.filter((w) => w.id !== target.id));
        this.score.update((s) => s + SCORE_INCREASE);
        this.completedWords.update((c) => c + 1);
        this.typedText.set('');
        this.sound.playHit();
      }
    }
  }

  private endGame(): void {
    this.gameOver.set(true);
    cancelAnimationFrame(this.rafHandle);
    clearInterval(this.spawnHandle);
    clearInterval(this.speedUpHandle);
  }

  playAgain(): void {
    this.router.navigateByUrl('/wordtris', { skipLocationChange: false }).then(() => window.location.reload());
  }

  backToMenu(): void {
    this.router.navigateByUrl('/tutor');
  }
}
