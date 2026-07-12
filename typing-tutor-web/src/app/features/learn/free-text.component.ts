import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { StorageService } from '../../core/storage.service';

@Component({
  selector: 'app-free-text',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './free-text.component.html',
  styleUrl: '../results/results.component.scss',
})
export class FreeTextComponent {
  text = '';
  readonly error = signal('');
  readonly saved = signal(false);

  constructor(private auth: AuthService, private storage: StorageService, private router: Router) {
    this.text = this.storage.getFreeText(this.username);
  }

  private get username(): string {
    return this.auth.currentUser() ?? '';
  }

  save(): void {
    this.error.set('');
    this.saved.set(false);
    if (this.text.trim().length < 10) {
      this.error.set('Please enter at least 10 characters.');
      return;
    }
    this.storage.saveFreeText(this.username, this.text.trim());
    this.saved.set(true);
  }

  practice(): void {
    this.save();
    if (this.error()) return;
    this.router.navigate(['/tutor/session'], { queryParams: { mode: 'practice', skillId: '', source: 'free' } });
  }
}
