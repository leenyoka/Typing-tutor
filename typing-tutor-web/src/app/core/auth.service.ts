import { Injectable, signal } from '@angular/core';
import { StorageService } from './storage.service';
import { hashPassword, verifyPassword } from './password';

const SESSION_KEY = 'tt.session'; // username, or absent/empty for guest

@Injectable({ providedIn: 'root' })
export class AuthService {
  // '' means guest mode; undefined means no active session at all (still on login screen)
  readonly currentUser = signal<string | undefined>(sessionStorage.getItem(SESSION_KEY) ?? undefined);

  constructor(private storage: StorageService) {}

  get isGuest(): boolean {
    return this.currentUser() === '';
  }

  isUsernameTaken(username: string): boolean {
    return this.storage.getAllUsers().some((u) => u.username === username);
  }

  async register(username: string, password: string): Promise<void> {
    const passwordHash = await hashPassword(password);
    this.storage.insertUser({ username, passwordHash });
  }

  async login(username: string, password: string): Promise<'ok' | 'not-found' | 'wrong-password'> {
    const user = this.storage.getUser(username);
    if (!user) return 'not-found';
    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok) return 'wrong-password';
    this.setSession(username);
    return 'ok';
  }

  continueAsGuest(): void {
    this.setSession('');
  }

  loginAfterRegister(username: string): void {
    this.setSession(username);
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.currentUser.set(undefined);
  }

  private setSession(username: string): void {
    sessionStorage.setItem(SESSION_KEY, username);
    this.currentUser.set(username);
  }
}
