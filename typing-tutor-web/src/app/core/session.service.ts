import { Injectable, signal, computed } from '@angular/core';
import { StorageService } from './storage.service';
import { getFinger, getHand, getNumFinger, Finger, Hand } from './qwerty';

export type SessionMode = 'practice' | 'test';

export interface KeyLogEntry {
  key: string;
  correct: boolean;
  reactionMs: number;
  hand: Hand;
  finger: Finger | '';
}

export interface SessionResult {
  testId: number;
  mode: SessionMode;
  skillId: string;
  username: string;
  totalKeyStrokes: number;
  incorrectKeyStrokes: number;
  durationSeconds: number;
  speed: number;
  speedUnit: 'wpm' | 'cpm';
  accuracy: number;
  keyLog: KeyLogEntry[];
  difficultKeys: string[];
  date: string;
  time: string;
}

// Ports the desktop app's session-tracking trio (ManageTest / PressWatcher / TypingSpeed,
// see Typing Tutor/PressWatcher.cs and Typing Tutor/TypingSpeed.cs) into one signal-based service.
@Injectable({ providedIn: 'root' })
export class SessionService {
  readonly text = signal('');
  readonly typedLength = signal(0);
  readonly running = signal(false);
  readonly elapsedSeconds = signal(0);
  readonly keyLog = signal<KeyLogEntry[]>([]);
  readonly mode = signal<SessionMode>('practice');
  readonly skillId = signal('');

  readonly errorCount = computed(() => this.keyLog().filter((k) => !k.correct).length);
  readonly currentChar = computed(() => this.text()[this.typedLength()] ?? '');
  readonly previousChar = computed(() => this.text()[this.typedLength() - 1] ?? '');
  readonly progressPercent = computed(() =>
    this.text().length === 0 ? 0 : Math.min(100, Math.round((this.typedLength() / this.text().length) * 100)),
  );

  readonly lastResult = signal<SessionResult | null>(null);

  private lastKeyTime = 0;
  private timerHandle: ReturnType<typeof setInterval> | undefined;

  constructor(private storage: StorageService) {}

  start(text: string, mode: SessionMode, skillId: string): void {
    this.text.set(text);
    this.typedLength.set(0);
    this.keyLog.set([]);
    this.mode.set(mode);
    this.skillId.set(skillId);
    this.elapsedSeconds.set(0);
    this.running.set(true);
    this.lastKeyTime = performance.now();

    clearInterval(this.timerHandle);
    this.timerHandle = setInterval(() => this.elapsedSeconds.update((s) => s + 1), 1000);
  }

  // Returns true once the full text has been typed. Mirrors TouchType.xaml.cs's typo()/Move()
  // split: a wrong key logs an error but does NOT advance — the same character must be pressed
  // correctly before moving on.
  press(char: string): boolean {
    if (!this.running()) return false;

    const expected = this.currentChar();
    const now = performance.now();
    const reactionMs = now - this.lastKeyTime;
    this.lastKeyTime = now;

    const correct = char === expected;
    const hand = getHand(expected === ' ' ? ' ' : expected, this.previousChar());
    const finger = getFinger(expected);

    this.keyLog.update((log) => [...log, { key: expected, correct, reactionMs, hand, finger }]);

    if (!correct) return false;

    this.typedLength.update((n) => n + 1);
    if (this.typedLength() >= this.text().length) {
      this.finish();
      return true;
    }
    return false;
  }

  pressNumpad(char: string): boolean {
    const finger = getNumFinger(char);
    const correct = char === this.currentChar();
    this.keyLog.update((log) => [...log, { key: char, correct, reactionMs: 0, hand: 'right', finger }]);

    if (!correct) return false;

    this.typedLength.update((n) => n + 1);
    if (this.typedLength() >= this.text().length) {
      this.finish();
      return true;
    }
    return false;
  }

  private finish(): void {
    this.running.set(false);
    clearInterval(this.timerHandle);

    const log = this.keyLog();
    const totalKeyStrokes = log.length;
    const incorrectKeyStrokes = log.filter((k) => !k.correct).length;
    const durationSeconds = Math.max(1, this.elapsedSeconds());

    const words = totalKeyStrokes / 5;
    const wpm = Math.max(0, Math.round((words - incorrectKeyStrokes) * (60 / durationSeconds)));
    const cpm = wpm * 5;
    const accuracy =
      incorrectKeyStrokes > 0 ? 100 - Math.round((incorrectKeyStrokes * 100) / totalKeyStrokes) : 100;

    const username = '__pending__'; // filled in by finalize(), which callers invoke with the real user
    const now = new Date();

    const result: SessionResult = {
      testId: this.storage.nextTestId(),
      mode: this.mode(),
      skillId: this.skillId(),
      username,
      totalKeyStrokes,
      incorrectKeyStrokes,
      durationSeconds,
      speed: wpm,
      speedUnit: 'wpm',
      accuracy,
      keyLog: log,
      difficultKeys: [...new Set(log.filter((k) => !k.correct).map((k) => k.key))],
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
    };

    this.lastResult.set(result);
  }

  // Persists the finished session for a real (non-guest) user: test record, difficult keys,
  // and updated best speed/accuracy for the skill (mirrors DataAccess.InsertTest /
  // InsertTestDifficultKey / updateUserSkill).
  persist(username: string, speedUnit: 'wpm' | 'cpm'): void {
    const result = this.lastResult();
    if (!result || !username) return;

    const speed = speedUnit === 'cpm' ? result.speed * 5 : result.speed;
    const finalResult: SessionResult = { ...result, username, speedUnit, speed };
    this.lastResult.set(finalResult);

    this.storage.insertTest({
      testId: result.testId,
      totalKeyStrokes: result.totalKeyStrokes,
      incorrectKeyStrokes: result.incorrectKeyStrokes,
      durationSeconds: result.durationSeconds,
      skillId: result.skillId,
      date: result.date,
      time: result.time,
      username,
    });

    for (const key of result.difficultKeys) {
      this.storage.insertTestDifficultKey({ testId: result.testId, keyName: key });
      if (result.mode === 'practice' && result.skillId) {
        this.storage.upsertPracticeDifficultKey({ username, skillId: result.skillId, keyName: key });
      }
    }

    if (result.skillId) {
      const existing = this.storage
        .getUserSkills(username)
        .find((s) => s.skillId === result.skillId);
      const best = existing && existing.speed > speed ? existing.speed : speed;
      const bestAccuracy = existing && existing.accuracy > result.accuracy ? existing.accuracy : result.accuracy;
      this.storage.upsertUserSkill({ username, skillId: result.skillId, speed: best, accuracy: bestAccuracy });
    }
  }

  stop(): void {
    this.running.set(false);
    clearInterval(this.timerHandle);
  }
}
