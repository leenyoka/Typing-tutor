import { Component, computed, input } from '@angular/core';
import { getFinger, getHand, Hand, needsShift, shiftHand } from '../../core/qwerty';

// The real hand illustration (Images/Hands/left.png, right.png), shown full and static beside
// the keyboard, with a colored dot marking whichever fingertip should press the next key —
// simple, always reads as an actual hand, no partial-image animation artifacts.
type FingerName = 'pinkie' | 'ring' | 'middle' | 'index' | 'thumb';

const LEFT_DOT_POSITIONS: Record<FingerName, { x: number; y: number }> = {
  pinkie: { x: 17.8, y: 36.6 },
  ring: { x: 31.3, y: 23.2 },
  middle: { x: 47.1, y: 19.2 },
  index: { x: 65.1, y: 25.5 },
  thumb: { x: 82.9, y: 58.1 },
};

const RIGHT_DOT_POSITIONS: Record<FingerName, { x: number; y: number }> = {
  index: { x: 32.7, y: 21.5 },
  middle: { x: 50.5, y: 17.7 },
  ring: { x: 64.7, y: 20.8 },
  pinkie: { x: 76.5, y: 33.3 },
  thumb: { x: 19.8, y: 54.7 },
};

@Component({
  selector: 'app-hand',
  standalone: true,
  templateUrl: './hands.component.html',
  styleUrl: './hands.component.scss',
})
export class HandsComponent {
  readonly side = input.required<Hand>();
  readonly activeKey = input<string>('');
  readonly previousKey = input<string>('');

  readonly image = computed(() => (this.side() === 'left' ? 'assets/images/Hands/left.png' : 'assets/images/Hands/right.png'));
  readonly alt = computed(() => (this.side() === 'left' ? 'Left hand' : 'Right hand'));

  private readonly positions = computed(() => (this.side() === 'left' ? LEFT_DOT_POSITIONS : RIGHT_DOT_POSITIONS));

  readonly activeHand = computed<Hand | null>(() => {
    const key = this.activeKey();
    if (!key) return null;
    return getHand(key === ' ' ? ' ' : key, this.previousKey());
  });

  readonly activeFinger = computed<FingerName | null>(() => {
    const key = this.activeKey();
    if (!key) return null;
    return getFinger(key);
  });

  // The letter/space's own finger, shown on whichever hand presses it.
  readonly primaryDot = computed(() => {
    if (this.activeHand() !== this.side() || !this.activeFinger()) return null;
    return this.positions()[this.activeFinger()!];
  });

  // For capital letters / shifted symbols, the Shift key held by the opposite hand's pinkie.
  readonly shiftDot = computed(() => {
    const key = this.activeKey();
    if (!key || !needsShift(key)) return null;
    if (shiftHand(key, this.previousKey()) !== this.side()) return null;
    return this.positions().pinkie;
  });
}
