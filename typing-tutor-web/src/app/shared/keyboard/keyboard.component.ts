import { Component, input } from '@angular/core';
import { KEYBOARD_ROWS, basePhysicalKey, getFinger, getHand, needsShift, shiftHand } from '../../core/qwerty';

const LABELS: Record<string, string> = {
  backspace: 'BSpace',
  tab: 'Tab',
  capslock: 'Lock',
  enter: 'Enter',
  shiftleft: 'Shift',
  shiftright: 'Shift',
  space: 'Space',
};

@Component({
  selector: 'app-keyboard',
  standalone: true,
  templateUrl: './keyboard.component.html',
  styleUrl: './keyboard.component.scss',
})
export class KeyboardComponent {
  readonly activeKey = input<string>('');
  readonly previousKey = input<string>('');

  readonly rows = KEYBOARD_ROWS;

  label(key: string): string {
    return LABELS[key] ?? key.toUpperCase();
  }

  isActive(key: string): boolean {
    const raw = this.activeKey();
    if (!raw) return false;

    if (key === 'shiftleft' || key === 'shiftright') {
      if (!needsShift(raw)) return false;
      const hand = shiftHand(raw, this.previousKey());
      return (key === 'shiftleft' && hand === 'left') || (key === 'shiftright' && hand === 'right');
    }

    if (key === 'space') return raw === ' ';
    return basePhysicalKey(raw) === key;
  }

  keyClasses(key: string): string {
    const classes = ['key', `key-${key}`];
    if (!this.isActive(key)) return classes.join(' ');

    classes.push('key-active');
    if (key === 'shiftleft' || key === 'shiftright') {
      classes.push('hl-shift');
    } else {
      const raw = this.activeKey();
      const hand = getHand(raw === ' ' ? ' ' : raw, this.previousKey());
      const finger = getFinger(raw);
      classes.push(`hl-${hand}-${finger}`);
    }
    return classes.join(' ');
  }
}
