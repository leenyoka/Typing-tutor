import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Lesson {
  title: string;
  body: string[];
}

// Authored fresh: the desktop app's Learn.xaml pointed at an index.html that was never
// actually present in its source tree, so there was no original content to port.
const LESSONS: Lesson[] = [
  {
    title: '1. Hand position',
    body: [
      'Rest your fingers on the home row: left hand on A S D F, right hand on J K L ;.',
      'Your thumbs rest lightly on the space bar.',
      'Curve your fingers naturally, as if holding a small ball.',
    ],
  },
  {
    title: '2. The home row',
    body: [
      'Every finger has "home" keys it always returns to between presses.',
      'Practice reaching for other keys and returning to the home row without looking down.',
      'Try the Home Row practice exercise from the menu to build this muscle memory.',
    ],
  },
  {
    title: '3. Reaching up and down',
    body: [
      'The row above the home row (Q W E R T...) and the row below (Z X C V B...) are reached by the same fingers as the home-row key directly above or below them.',
      'Keep your wrists still — move only your fingers.',
    ],
  },
  {
    title: '4. Shift, punctuation and numbers',
    body: [
      'Use the opposite hand\'s pinkie to press Shift while typing a capital letter or symbol.',
      'The number row and symbols follow the same finger-to-column pattern as the letter rows below them.',
    ],
  },
  {
    title: '5. Speed and accuracy',
    body: [
      'Accuracy comes before speed — a fast typist who fixes errors is slower than an accurate one.',
      'Use the Progress page to track your best speed and accuracy per skill over time.',
      'The Difficult Keys view after a session highlights exactly which keys tripped you up.',
    ],
  },
];

@Component({
  selector: 'app-learn',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './learn.component.html',
  styleUrl: '../results/results.component.scss',
})
export class LearnComponent {
  readonly lessons = LESSONS;
  readonly activeIndex = signal(0);

  select(i: number): void {
    this.activeIndex.set(i);
  }
}
