import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-after-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './after-register.component.html',
  styleUrl: './auth.scss',
})
export class AfterRegisterComponent {
  readonly choice = signal<'tutor' | 'tutor-learner'>('tutor');

  constructor(private route: ActivatedRoute, private router: Router) {}

  continue(): void {
    if (this.choice() === 'tutor-learner') {
      this.router.navigateByUrl('/learn');
    } else {
      this.router.navigateByUrl('/tutor');
    }
  }
}
