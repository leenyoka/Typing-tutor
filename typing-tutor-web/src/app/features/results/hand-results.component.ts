import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionService } from '../../core/session.service';
import { Finger, Hand } from '../../core/qwerty';

interface FingerStat {
  hand: Hand;
  finger: Finger;
  presses: number;
  errors: number;
  accuracy: number;
}

const FINGERS: Array<{ hand: Hand; finger: Finger }> = [
  { hand: 'left', finger: 'pinkie' },
  { hand: 'left', finger: 'ring' },
  { hand: 'left', finger: 'middle' },
  { hand: 'left', finger: 'index' },
  { hand: 'right', finger: 'index' },
  { hand: 'right', finger: 'middle' },
  { hand: 'right', finger: 'ring' },
  { hand: 'right', finger: 'pinkie' },
];

@Component({
  selector: 'app-hand-results',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hand-results.component.html',
  styleUrl: './results.component.scss',
})
export class HandResultsComponent {
  constructor(public session: SessionService) {}

  readonly stats = computed<FingerStat[]>(() => {
    const log = this.session.lastResult()?.keyLog ?? [];
    return FINGERS.map(({ hand, finger }) => {
      const presses = log.filter((k) => k.hand === hand && k.finger === finger);
      const errors = presses.filter((k) => !k.correct).length;
      const accuracy = presses.length === 0 ? 100 : Math.round(((presses.length - errors) / presses.length) * 100);
      return { hand, finger, presses: presses.length, errors, accuracy };
    });
  });
}
