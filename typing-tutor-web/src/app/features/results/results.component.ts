import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionService } from '../../core/session.service';
import { SKILLS } from '../../core/models';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss',
})
export class ResultsComponent {
  constructor(public session: SessionService) {}

  skillName(skillId: string): string {
    return SKILLS.find((s) => s.skillId === skillId)?.skillName ?? 'Custom text';
  }
}
