import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from './core/auth.service';

/**
 * Root shell - production enterprise layout.
 * Shows full top nav + sidebar only when authenticated.
 * Uses router-outlet for Login vs Desktop (and future pages).
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatToolbarModule, MatIconModule, MatButtonModule, MatMenuModule],
  template: `
    <div class="min-h-screen bg-zinc-950 text-zinc-100 dark">
      @if (auth.isAuthenticated()) {
        <mat-toolbar class="bg-zinc-900 border-b border-zinc-800 px-6 h-14">
          <div class="flex items-center gap-3 font-semibold tracking-tight text-xl">
            <span class="text-emerald-400">⚡</span>
            <span>AetherCC</span>
            <span class="text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono">MPOWER LITE</span>
          </div>

          <div class="flex-1"></div>

          <button mat-button class="text-sm">
            <mat-icon>business</mat-icon>
            {{ auth.tenant()?.name || 'Demo Tenant' }}
          </button>

          <div class="flex items-center gap-2 ml-4">
            <span class="text-sm text-zinc-400">{{ auth.user()?.fullName || 'Agent' }}</span>
            <button mat-icon-button (click)="logout()">
              <mat-icon>logout</mat-icon>
            </button>
            <button mat-icon-button (click)="toggleTheme()">
              <mat-icon>dark_mode</mat-icon>
            </button>
          </div>
        </mat-toolbar>

        <div class="flex h-[calc(100vh-56px)]">
          <div class="w-64 bg-zinc-900 border-r border-zinc-800 p-4 flex flex-col">
            <div class="text-xs uppercase tracking-widest text-zinc-500 mb-2">AGENT DESKTOP</div>
            <nav class="space-y-1 text-sm">
              <a routerLink="/desktop" class="flex items-center gap-2 px-3 py-2 rounded hover:bg-zinc-800">
                <mat-icon>headset_mic</mat-icon> My Desktop
              </a>
              <a routerLink="/desktop" class="flex items-center gap-2 px-3 py-2 rounded hover:bg-zinc-800">
                <mat-icon>list</mat-icon> Queues &amp; Interactions
              </a>
              <a routerLink="/desktop" class="flex items-center gap-2 px-3 py-2 rounded hover:bg-zinc-800">
                <mat-icon>insights</mat-icon> Analytics
              </a>
            </nav>
            <div class="mt-auto pt-6 border-t border-zinc-800 text-[10px] text-zinc-500">
              Full production-grade • 11 modules architecture
            </div>
          </div>

          <div class="flex-1 overflow-auto p-6 bg-zinc-950">
            <router-outlet></router-outlet>
          </div>
        </div>
      } @else {
        <router-outlet></router-outlet>
      }
    </div>
  `,
})
export class AppComponent {
  auth = inject(AuthService);
  private router = inject(Router);

  toggleTheme() {
    document.documentElement.classList.toggle('dark');
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
