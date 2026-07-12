import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { StorageService } from '../../core/storage.service';
import { AppSettings } from '../../core/models';

@Component({
  selector: 'app-options',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './options.component.html',
  styleUrl: '../results/results.component.scss',
})
export class OptionsComponent {
  readonly settings: ReturnType<typeof signal<AppSettings>>;
  readonly saved = signal(false);

  constructor(private auth: AuthService, private storage: StorageService) {
    this.settings = signal<AppSettings>(this.load());
  }

  private get username(): string {
    return this.auth.currentUser() ?? '';
  }

  private load(): AppSettings {
    return this.username ? this.storage.getUserSettings(this.username) : this.storage.getGuestSettings();
  }

  update<K extends keyof AppSettings>(key: K, value: AppSettings[K]): void {
    this.settings.update((s) => ({ ...s, [key]: value }));
  }

  save(): void {
    if (this.username) {
      this.storage.saveUserSettings(this.username, this.settings());
    } else {
      this.storage.saveGuestSettings(this.settings());
    }
    this.saved.set(true);
    setTimeout(() => this.saved.set(false), 2000);
  }
}
