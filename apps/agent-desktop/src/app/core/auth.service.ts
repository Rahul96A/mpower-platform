import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { LoginRequest, LoginResponse } from '@mpower-platform/shared/contracts/auth.contracts';

const API_BASE = '/api/v1'; // proxied in dev

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user = signal<any>(null);
  private _tenant = signal<any>(null);
  private _token = signal<string | null>(localStorage.getItem('accessToken'));

  user = this._user.asReadonly();
  tenant = this._tenant.asReadonly();
  isAuthenticated = signal(!!this._token());

  constructor(private http: HttpClient) {}

  async login(credentials: { email: string; password: string }): Promise<LoginResponse> {
    const res = await firstValueFrom(
      this.http.post<LoginResponse>(`${API_BASE}/auth/login`, credentials as LoginRequest),
    );
    this.setSession(res);
    return res;
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    this._token.set(null);
    this._user.set(null);
    this._tenant.set(null);
    this.isAuthenticated.set(false);
  }

  getToken(): string | null {
    return this._token();
  }

  private setSession(res: LoginResponse) {
    localStorage.setItem('accessToken', res.accessToken);
    localStorage.setItem('refreshToken', res.refreshToken);
    this._token.set(res.accessToken);
    this._user.set(res.user);
    this._tenant.set(res.tenant);
    this.isAuthenticated.set(true);
  }
}
