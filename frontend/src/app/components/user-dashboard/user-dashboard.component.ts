import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IssueService } from '../../services/issue.service';
import { AuthService } from '../../services/auth.service';
import * as L from 'leaflet';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard-container">
      <div class="header-section">
        <h2 class="neon-text-cyan">Resident Dashboard</h2>
        <button class="neon-btn" (click)="showForm = !showForm">
          {{ showForm ? 'View My Reports' : 'Report New Issue' }}
        </button>
      </div>

      <div *ngIf="showForm" class="glass-card report-card">
        <h3>Report an Issue</h3>
        <form (ngSubmit)="submitIssue()">
          <div class="form-group">
            <label>Title</label>
            <input type="text" [(ngModel)]="newIssue.title" name="title" required placeholder="Short title">
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea [(ngModel)]="newIssue.description" name="description" required placeholder="Describe the problem..."></textarea>
          </div>
          
          <div class="map-section">
            <label>Pin Location on Map</label>
            <div id="map" class="mini-map"></div>
            <p *ngIf="newIssue.latitude" class="location-text">
              Selected: {{ newIssue.latitude.toFixed(4) }}, {{ newIssue.longitude.toFixed(4) }}
            </p>
          </div>

          <div class="form-group">
            <label>Upload Image</label>
            <input type="file" (change)="onFileSelected($event)" accept="image/*">
          </div>

          <button type="submit" class="neon-btn" [disabled]="submitting">
            {{ submitting ? 'Submitting...' : 'Submit Report' }}
          </button>
        </form>
      </div>

      <div *ngIf="!showForm" class="issues-grid">
        <div *ngFor="let issue of myIssues" class="glass-card issue-card">
          <div class="issue-header">
            <h4>{{ issue.title }}</h4>
            <span class="status-badge" [ngClass]="issue.status.toLowerCase()">{{ issue.status }}</span>
          </div>
          <p class="description">{{ issue.description }}</p>
          <div class="issue-footer">
            <span>{{ issue.createdAt | date:'short' }}</span>
          </div>
        </div>
        <div *ngIf="myIssues.length === 0" class="no-data">
          <p>You haven't reported any issues yet.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .header-section { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    .report-card { max-width: 600px; margin: 0 auto; }
    .mini-map { height: 300px; width: 100%; border-radius: 8px; margin: 1rem 0; border: 1px solid var(--neon-cyan); }
    .location-text { font-size: 0.8rem; color: var(--neon-green); margin-top: -0.5rem; }
    .issues-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
    .issue-card { padding: 1.5rem; }
    .issue-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem; }
    .status-badge { padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: bold; text-transform: uppercase; }
    .pending { background: rgba(255, 184, 0, 0.2); color: #ffb800; border: 1px solid #ffb800; }
    .assigned { background: rgba(0, 243, 255, 0.2); color: var(--neon-cyan); border: 1px solid var(--neon-cyan); }
    .resolved { background: rgba(0, 255, 102, 0.2); color: var(--neon-green); border: 1px solid var(--neon-green); }
    .no-data { text-align: center; grid-column: 1 / -1; padding: 4rem; color: var(--text-secondary); }
  `]
})
export class UserDashboardComponent implements OnInit, AfterViewInit {
  showForm = false;
  submitting = false;
  myIssues: any[] = [];
  newIssue = { title: '', description: '', latitude: 0, longitude: 0, image: null as File | null };
  private map: any;
  private marker: any;

  constructor(private issueService: IssueService, private auth: AuthService) {}

  ngOnInit() {
    this.loadMyIssues();
  }

  ngAfterViewInit() {
    if (this.showForm) {
      this.initMap();
    }
  }

  loadMyIssues() {
    const user = this.auth.getUser();
    if (user) {
      this.issueService.getUserIssues(user.id).subscribe(issues => this.myIssues = issues);
    }
  }

  onFileSelected(event: any) {
    this.newIssue.image = event.target.files[0];
  }

  initMap() {
    setTimeout(() => {
      this.map = L.map('map').setView([17.3850, 78.4867], 13); // Default to Hyderabad or similar
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.map);
      
      this.map.on('click', (e: any) => {
        const { lat, lng } = e.latlng;
        this.newIssue.latitude = lat;
        this.newIssue.longitude = lng;
        if (this.marker) this.map.removeLayer(this.marker);
        this.marker = L.marker([lat, lng]).addTo(this.map);
      });
    }, 100);
  }

  submitIssue() {
    if (!this.newIssue.latitude) {
      alert('Please pin a location on the map');
      return;
    }
    this.submitting = true;
    const user = this.auth.getUser();
    const formData = new FormData();
    formData.append('title', this.newIssue.title);
    formData.append('description', this.newIssue.description);
    formData.append('latitude', this.newIssue.latitude.toString());
    formData.append('longitude', this.newIssue.longitude.toString());
    formData.append('userId', user.id.toString());
    if (this.newIssue.image) {
      formData.append('image', this.newIssue.image);
    }

    this.issueService.reportIssue(formData).subscribe({
      next: () => {
        this.submitting = false;
        this.showForm = false;
        this.loadMyIssues();
        alert('Issue reported successfully!');
      },
      error: () => {
        this.submitting = false;
        alert('Failed to report issue');
      }
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (this.showForm) {
      this.initMap();
    }
  }
}
