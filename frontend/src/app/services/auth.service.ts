import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, Inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        if (response && response.jwt && this.isBrowser) {
          localStorage.setItem('jwtToken', response.jwt);
        }
      })
    );
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem('jwtToken');
    }
  }

  getToken(): string | null {
    return this.isBrowser ? localStorage.getItem('jwtToken') : null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Basic role checking (can be expanded)
  hasRole(role: string): boolean {
    const token = this.getToken();
    if (token) {
      // Decode JWT to get roles (requires jwt-decode library or manual parsing)
      // For simplicity, let's assume we can determine roles from the token or another source.
      // In a real app, you'd decode the token and check 'roles' claim.
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.roles && payload.roles.includes(role);
    }
    return false;
  }
}