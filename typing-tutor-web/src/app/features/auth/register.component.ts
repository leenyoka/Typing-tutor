import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './auth.scss',
})
export class RegisterComponent {
  username = '';
  password = '';
  repeatPassword = '';
  readonly error = signal('');

  constructor(private auth: AuthService, private router: Router) {}

  async register(): Promise<void> {
    this.error.set('');

    const username = this.username.trim();
    if (!username || !this.password || !this.repeatPassword) {
      this.error.set('Please fill in all fields.');
      return;
    }
    if (!isNaN(Number(username))) {
      this.error.set('Username cannot be a number.');
      return;
    }
    if (this.auth.isUsernameTaken(username)) {
      this.error.set('Please choose another username, that one is already taken.');
      return;
    }
    if (this.password !== this.repeatPassword) {
      this.error.set('Password does not match.');
      return;
    }

    await this.auth.register(username, this.password);
    this.auth.loginAfterRegister(username);
    this.router.navigate(['/after-register'], { queryParams: { username } });
  }
}
