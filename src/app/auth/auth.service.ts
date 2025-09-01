import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = signal(false);
  private adminCredentials = {
    email: 'admin@webdream.tech',
    password: 'admin1234'
  };

  constructor(private router: Router) {
    // Check if user is already logged in
    const token = localStorage.getItem('admin_token');
    if (token) {
      this.isAuthenticated.set(true);
    }
  }

  login(email: string, password: string): boolean {
    if (email === this.adminCredentials.email && password === this.adminCredentials.password) {
      this.isAuthenticated.set(true);
      localStorage.setItem('admin_token', 'authenticated');
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAuthenticated.set(false);
    localStorage.removeItem('admin_token');
    this.router.navigate(['/admin/login']);
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated();
  }
}
