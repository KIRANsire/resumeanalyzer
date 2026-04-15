import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav *ngIf="auth.isLoggedIn()" class="navbar glass-card">
      <div class="logo neon-text-cyan" (click)="goHome()">CityBeacon</div>
      <div class="nav-links">
        <span class="user-info">Logged in as: <strong class="neon-text-pink">{{ auth.getRole() }}</strong></span>
        <button (click)="onLogout()" class="neon-btn logout-btn">Logout</button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      margin: 1rem;
      border-radius: 12px;
      position: sticky;
      top: 1rem;
      z-index: 1000;
    }
    .logo { font-size: 1.5rem; font-weight: 800; cursor: pointer; }
    .nav-links { display: flex; align-items: center; gap: 2rem; }
    .user-info { font-size: 0.9rem; color: var(--text-secondary); }
    .logout-btn { padding: 0.5rem 1rem; font-size: 0.8rem; border-color: var(--neon-pink); color: var(--neon-pink); }
    .logout-btn:hover { background: var(--neon-pink); color: #fff; box-shadow: 0 0 15px var(--neon-pink); }
  `]
})
export class NavbarComponent {
  constructor(public auth: AuthService, private router: Router) {}

  onLogout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  goHome() {
    const role = this.auth.getRole();
    if (role === 'ADMIN') this.router.navigate(['/admin-dashboard']);
    else if (role === 'EMPLOYEE') this.router.navigate(['/employee-dashboard']);
    else this.router.navigate(['/user-dashboard']);
  }
}
