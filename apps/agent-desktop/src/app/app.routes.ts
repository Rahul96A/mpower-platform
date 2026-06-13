import { Routes } from '@angular/router';
import { AgentDesktopComponent } from './features/agent-desktop/agent-desktop.component';
import { LoginComponent } from './features/auth/login.component';
import { authGuard } from './core/auth.guard';

export const appRoutes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'desktop', pathMatch: 'full' },
  { path: 'desktop', component: AgentDesktopComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'desktop' },
];
