import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

/**
 * Production login page.
 * Uses seeded demo accounts from `npm run seed:demo`.
 * agent@acme.in / Demo@12345
 * owner@mpower.in / Demo@12345
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-zinc-950">
      <mat-card class="w-full max-w-md p-8 bg-zinc-900 border border-zinc-800">
        <div class="text-center mb-8">
          <div class="text-emerald-400 text-3xl font-semibold tracking-tighter">AetherCC</div>
          <div class="text-zinc-400 mt-1">Enterprise Contact Center Platform</div>
        </div>

        <form (ngSubmit)="onLogin()" #f="ngForm">
          <mat-form-field class="w-full" appearance="outline">
            <mat-label>Email</mat-label>
            <input matInput type="email" [(ngModel)]="email" name="email" required email />
          </mat-form-field>

          <mat-form-field class="w-full" appearance="outline">
            <mat-label>Password</mat-label>
            <input matInput type="password" [(ngModel)]="password" name="password" required />
          </mat-form-field>

          @if (error()) {
            <div class="text-red-400 text-sm mb-4">{{ error() }}</div>
          }

          <button mat-raised-button color="primary" class="w-full h-12 text-base" [disabled]="loading() || !f.valid">
            {{ loading() ? 'Signing in...' : 'Sign in' }}
          </button>
        </form>

        <div class="mt-6 text-xs text-center text-zinc-500">
          Demo accounts: agent&#64;acme.in / Demo&#64;12345<br />
          (or owner&#64;mpower.in)
        </div>
      </mat-card>
    </div>
  `,
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = 'agent@acme.in';
  password = 'Demo@12345';
  loading = signal(false);
  error = signal<string | null>(null);

  async onLogin() {
    this.loading.set(true);
    this.error.set(null);
    try {
      await this.auth.login({ email: this.email, password: this.password });
      this.router.navigate(['/desktop']);
    } catch (e: any) {
      this.error.set(e?.error?.message || 'Login failed. Check credentials and that API is running.');
    } finally {
      this.loading.set(false);
    }
  }
}
