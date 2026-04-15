import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="glass-card login-card">
        <h1 class="neon-text-cyan">CityBeacon</h1>
        <p class="subtitle">Light up your city's progress</p>
        
        <form (ngSubmit)="onLogin()">
          <div class="form-group">
            <label>Username</label>
            <input type="text" [(ngModel)]="credentials.username" name="username" required placeholder="Enter username">
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="credentials.password" name="password" required placeholder="Enter password">
          </div>
          
          <button type="submit" class="neon-btn" style="width: 100%">Login</button>
        </form>
        
        <div class="footer-links">
          <p>Don't have an account? <span (click)="goToSignup()" class="link neon-text-pink">Sign Up</span></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: radial-gradient(circle at center, rgba(0, 243, 255, 0.05) 0%, transparent 70%);
    }
    .login-card {
      width: 100%;
      max-width: 400px;
      text-align: center;
    }
    h1 { margin-bottom: 0.5rem; font-size: 2.5rem; }
    .subtitle { color: var(--text-secondary); margin-bottom: 2rem; }
    .form-group { text-align: left; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: var(--text-secondary); }
    .footer-links { margin-top: 1.5rem; font-size: 0.9rem; }
    .link { cursor: pointer; font-weight: 600; text-decoration: underline; }
  `]
})
export class LoginComponent {
  credentials = { username: '', password: '' };

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.auth.login(this.credentials).subscribe({
      next: (user) => {
        this.auth.setUser(user);
        this.redirectUser(user.role);
      },
      error: (err) => alert('Login failed: ' + (err.error?.message || 'Invalid credentials'))
    });
  }

  private redirectUser(role: string) {
    if (role === 'ADMIN') this.router.navigate(['/admin-dashboard']);
    else if (role === 'EMPLOYEE') this.router.navigate(['/employee-dashboard']);
    else this.router.navigate(['/user-dashboard']);
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
