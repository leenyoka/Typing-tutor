import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { SKILLS } from '../../core/models';
import { KeyboardComponent } from '../../shared/keyboard/keyboard.component';
import { HandsComponent } from '../../shared/hands/hands.component';

@Component({
  selector: 'app-hub',
  standalone: true,
  imports: [RouterLink, KeyboardComponent, HandsComponent],
  templateUrl: './hub.component.html',
  styleUrl: './hub.component.scss',
})
export class HubComponent {
  readonly skills = SKILLS;

  constructor(public auth: AuthService, private router: Router) {}

  startPractice(skillId: string): void {
    this.router.navigate(['/tutor/session'], { queryParams: { mode: 'practice', skillId } });
  }

  startTest(skillId: string): void {
    this.router.navigate(['/tutor/session'], { queryParams: { mode: 'test', skillId } });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
}
