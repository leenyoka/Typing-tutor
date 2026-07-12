import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './auth.scss',
})
export class LoginComponent {
  username = '';
  password = '';
  readonly error = signal('');

  constructor(private auth: AuthService, private router: Router) {}

  async login(): Promise<void> {
    this.error.set('');
    if (!this.username.trim() || !this.password) {
      this.error.set('Please enter username and password.');
      return;
    }
    const result = await this.auth.login(this.username.trim(), this.password);
    if (result === 'not-found') {
      this.error.set('Could not find a user with that username.');
      return;
    }
    if (result === 'wrong-password') {
      this.error.set('Your password is incorrect.');
      return;
    }
    this.router.navigateByUrl('/tutor');
  }

  continueAsGuest(): void {
    this.auth.continueAsGuest();
    this.router.navigateByUrl('/tutor');
  }
}
