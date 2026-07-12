import { Injectable } from '@angular/core';
import {
  AppSettings,
  DEFAULT_SETTINGS,
  PracticeDifficultKey,
  TestDifficultKey,
  TestResult,
  User,
  UserSettings,
  UserSkill,
} from './models';

const KEYS = {
  users: 'tt.users',
  userSkills: 'tt.userSkills',
  tests: 'tt.tests',
  userSettings: 'tt.userSettings',
  guestSettings: 'tt.guestSettings',
  testDifficultKeys: 'tt.testDifficultKeys',
  practiceDifficultKeys: 'tt.practiceDifficultKeys',
  freeText: 'tt.freeText.', // + username, one key per user
  nextTestId: 'tt.nextTestId',
} as const;

// Thin typed wrapper over localStorage, mirroring the desktop app's DataAccess.cs surface
// (see BussinessLayer/DataAccess.cs) but backed by the browser instead of a database.
@Injectable({ providedIn: 'root' })
export class StorageService {
  private read<T>(key: string, fallback: T): T {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }

  private write<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  // Users
  getAllUsers(): User[] {
    return this.read<User[]>(KEYS.users, []);
  }

  getUser(username: string): User | undefined {
    return this.getAllUsers().find((u) => u.username === username);
  }

  insertUser(user: User): void {
    const users = this.getAllUsers();
    users.push(user);
    this.write(KEYS.users, users);
  }

  // UserSkills
  getUserSkills(username: string): UserSkill[] {
    return this.read<UserSkill[]>(KEYS.userSkills, []).filter((s) => s.username === username);
  }

  upsertUserSkill(skill: UserSkill): void {
    const all = this.read<UserSkill[]>(KEYS.userSkills, []);
    const idx = all.findIndex((s) => s.username === skill.username && s.skillId === skill.skillId);
    if (idx >= 0) all[idx] = skill;
    else all.push(skill);
    this.write(KEYS.userSkills, all);
  }

  // Tests
  getUserTests(username: string): TestResult[] {
    return this.read<TestResult[]>(KEYS.tests, []).filter((t) => t.username === username);
  }

  insertTest(test: TestResult): void {
    const all = this.read<TestResult[]>(KEYS.tests, []);
    all.push(test);
    this.write(KEYS.tests, all);
  }

  nextTestId(): number {
    const next = this.read<number>(KEYS.nextTestId, 0) + 1;
    this.write(KEYS.nextTestId, next);
    return next;
  }

  // Settings (guest = global defaults, matching ManageOptions; logged-in = per-user, matching Usersettings)
  getGuestSettings(): AppSettings {
    return this.read<AppSettings>(KEYS.guestSettings, DEFAULT_SETTINGS);
  }

  saveGuestSettings(settings: AppSettings): void {
    this.write(KEYS.guestSettings, settings);
  }

  getUserSettings(username: string): AppSettings {
    const all = this.read<UserSettings[]>(KEYS.userSettings, []);
    const existing = all.find((s) => s.username === username);
    return existing ?? { ...DEFAULT_SETTINGS };
  }

  saveUserSettings(username: string, settings: AppSettings): void {
    const all = this.read<UserSettings[]>(KEYS.userSettings, []);
    const idx = all.findIndex((s) => s.username === username);
    const record: UserSettings = { ...settings, username };
    if (idx >= 0) all[idx] = record;
    else all.push(record);
    this.write(KEYS.userSettings, all);
  }

  // Difficult keys
  getTestDifficultKeys(testId: number): TestDifficultKey[] {
    return this.read<TestDifficultKey[]>(KEYS.testDifficultKeys, []).filter((k) => k.testId === testId);
  }

  insertTestDifficultKey(key: TestDifficultKey): void {
    const all = this.read<TestDifficultKey[]>(KEYS.testDifficultKeys, []);
    all.push(key);
    this.write(KEYS.testDifficultKeys, all);
  }

  getPracticeDifficultKeys(username: string, skillId: string): PracticeDifficultKey[] {
    return this.read<PracticeDifficultKey[]>(KEYS.practiceDifficultKeys, []).filter(
      (k) => k.username === username && k.skillId === skillId,
    );
  }

  upsertPracticeDifficultKey(key: PracticeDifficultKey): void {
    const all = this.read<PracticeDifficultKey[]>(KEYS.practiceDifficultKeys, []);
    const exists = all.some(
      (k) => k.username === key.username && k.skillId === key.skillId && k.keyName === key.keyName,
    );
    if (!exists) all.push(key);
    this.write(KEYS.practiceDifficultKeys, all);
  }

  removePracticeDifficultKey(key: PracticeDifficultKey): void {
    const all = this.read<PracticeDifficultKey[]>(KEYS.practiceDifficultKeys, []);
    this.write(
      KEYS.practiceDifficultKeys,
      all.filter((k) => !(k.username === key.username && k.skillId === key.skillId && k.keyName === key.keyName)),
    );
  }

  // Free text practice source
  getFreeText(username: string): string {
    return localStorage.getItem(KEYS.freeText + username) ?? '';
  }

  saveFreeText(username: string, text: string): void {
    localStorage.setItem(KEYS.freeText + username, text);
  }
}
