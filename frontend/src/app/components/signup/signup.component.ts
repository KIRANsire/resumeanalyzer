import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="signup-container">
      <div class="glass-card signup-card">
        <h1 class="neon-text-pink">Join CityBeacon</h1>
        <p class="subtitle">Be the light your community needs</p>
        
        <form (ngSubmit)="onSignup()">
          <div class="form-row">
            <div class="form-group">
              <label>Username</label>
              <input type="text" [(ngModel)]="user.username" name="username" required placeholder="User-123">
            </div>
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" [(ngModel)]="user.fullName" name="fullName" required placeholder="John Doe">
            </div>
          </div>
          
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="user.password" name="password" required placeholder="••••••••">
          </div>
          
          <div class="form-group">
            <label>I am a...</label>
            <select [(ngModel)]="user.role" name="role">
              <option value="USER">Resident</option>
              <option value="EMPLOYEE">City Employee</option>
            </select>
          </div>
          
          <button type="submit" class="neon-btn neon-btn-pink" style="width: 100%">Create Account</button>
        </form>
        
        <div class="footer-links">
          <p>Already have an account? <span (click)="goToLogin()" class="link neon-text-cyan">Login</span></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .signup-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 2rem;
    }
    .signup-card {
      width: 100%;
      max-width: 500px;
      text-align: center;
    }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    h1 { margin-bottom: 0.5rem; }
    .subtitle { color: var(--text-secondary); margin-bottom: 2rem; }
    .form-group { text-align: left; }
    label { display: block; margin-bottom: 0.5rem; color: var(--text-secondary); }
    .footer-links { margin-top: 1.5rem; font-size: 0.9rem; }
    .link { cursor: pointer; font-weight: 600; text-decoration: underline; }
  `]
})
export class SignupComponent {
  user = { username: '', password: '', fullName: '', role: 'USER' };

  constructor(private auth: AuthService, private router: Router) {}

  onSignup() {
    this.auth.register(this.user).subscribe({
      next: () => {
        alert('Signup successful! Please login.');
        this.router.navigate(['/login']);
      },
      error: (err) => alert('Signup failed: ' + (err.error?.message || 'Error occurred'))
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
