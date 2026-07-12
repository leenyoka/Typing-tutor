import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { StorageService } from '../../core/storage.service';
import { SKILLS } from '../../core/models';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './progress.component.html',
  styleUrl: '../results/results.component.scss',
})
export class ProgressComponent {
  constructor(private auth: AuthService, private storage: StorageService) {}

  readonly username = computed(() => this.auth.currentUser() ?? '');

  readonly skillProgress = computed(() => {
    const username = this.username();
    if (!username) return [];
    const userSkills = this.storage.getUserSkills(username);
    return SKILLS.map((skill) => {
      const record = userSkills.find((s) => s.skillId === skill.skillId);
      return {
        skillName: skill.skillName,
        speed: record?.speed ?? 0,
        accuracy: record?.accuracy ?? 0,
        attempted: !!record,
      };
    });
  });

  readonly testHistory = computed(() => {
    const username = this.username();
    if (!username) return [];
    return [...this.storage.getUserTests(username)].reverse().slice(0, 20);
  });
}
