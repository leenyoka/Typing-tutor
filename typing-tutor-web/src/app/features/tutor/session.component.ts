import { Component, HostListener, OnInit, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { StorageService } from '../../core/storage.service';
import { SessionMode, SessionService } from '../../core/session.service';
import { SKILL_FILES } from '../../core/models';
import { KeyboardComponent } from '../../shared/keyboard/keyboard.component';
import { HandsComponent } from '../../shared/hands/hands.component';
import { SoundService } from '../../core/sound.service';

@Component({
  selector: 'app-session',
  standalone: true,
  imports: [KeyboardComponent, HandsComponent],
  templateUrl: './session.component.html',
  styleUrl: './session.component.scss',
})
export class SessionComponent implements OnInit {
  readonly loading = signal(true);
  readonly loadError = signal('');

  // Windowed to a single line: a fixed amount of already-typed context, the current char, and
  // enough upcoming text to fill the line — so the text never wraps and the keyboard/hands below
  // it never move out of view.
  private static readonly BEHIND = 18;
  private static readonly AHEAD = 45;

  readonly windowStart = computed(() => Math.max(0, this.session.typedLength() - SessionComponent.BEHIND));
  readonly typedChars = computed(() => this.session.text().slice(this.windowStart(), this.session.typedLength()));
  readonly remainingChars = computed(() =>
    this.session.text().slice(this.session.typedLength(), this.session.typedLength() + SessionComponent.AHEAD),
  );
  readonly lastCorrect = computed(() => {
    const log = this.session.keyLog();
    return log.length === 0 || log[log.length - 1].correct;
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    public session: SessionService,
    private storage: StorageService,
    private auth: AuthService,
    private sound: SoundService,
  ) {}

  private soundEnabled(): boolean {
    const username = this.auth.currentUser();
    const settings = username ? this.storage.getUserSettings(username) : this.storage.getGuestSettings();
    return settings.soundEnabled;
  }

  async ngOnInit(): Promise<void> {
    const params = this.route.snapshot.queryParamMap;
    const mode = (params.get('mode') as SessionMode) ?? 'practice';
    const skillId = params.get('skillId') ?? '';
    const source = params.get('source') ?? 'skill';

    try {
      const text = source === 'free' ? this.loadFreeText() : await this.loadSkillText(skillId);
      if (!text.trim()) {
        this.loadError.set('No practice text available yet — add some in "My Own Text" first.');
        this.loading.set(false);
        return;
      }
      this.session.start(text, mode, skillId);
    } catch {
      this.loadError.set('Could not load the practice text.');
    } finally {
      this.loading.set(false);
    }
  }

  private loadFreeText(): string {
    const username = this.auth.currentUser() || '';
    return this.storage.getFreeText(username);
  }

  private async loadSkillText(skillId: string): Promise<string> {
    const files = SKILL_FILES.filter((f) => f.skillId === skillId);
    const file = files[Math.floor(Math.random() * files.length)];
    if (!file) return '';
    const raw = await firstValueFrom(this.http.get(`assets/lessons/${file.location}`, { responseType: 'text' }));
    return (raw ?? '').trim();
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.session.running()) return;
    if (event.key.length !== 1 && event.key !== ' ') return; // ignore modifier/navigation keys
    event.preventDefault();

    const wasCorrect = event.key === this.session.currentChar();
    const finished = this.session.press(event.key);

    if (this.soundEnabled()) {
      if (!wasCorrect) this.sound.playError();
      else if (finished) this.sound.playVictory();
    }

    if (finished) {
      const username = this.auth.currentUser();
      if (username) {
        const settings = this.storage.getUserSettings(username);
        this.session.persist(username, settings.speedUnit);
      }
      this.router.navigateByUrl('/results');
    }
  }

  quit(): void {
    this.session.stop();
    this.router.navigateByUrl('/tutor');
  }
}
