import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionService } from '../../core/session.service';
import { KEYBOARD_ROWS } from '../../core/qwerty';

@Component({
  selector: 'app-difficult-keys',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './difficult-keys.component.html',
  styleUrl: './results.component.scss',
})
export class DifficultKeysComponent {
  constructor(public session: SessionService) {}

  readonly rows = KEYBOARD_ROWS;

  isDifficult(key: string): boolean {
    const difficult = this.session.lastResult()?.difficultKeys ?? [];
    return difficult.includes(key) || (key === 'space' && difficult.includes(' '));
  }

  label(key: string): string {
    return key === 'space' ? 'SPACE' : key.toUpperCase();
  }
}
