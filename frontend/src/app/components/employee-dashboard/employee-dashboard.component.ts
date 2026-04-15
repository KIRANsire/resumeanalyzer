import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IssueService } from '../../services/issue.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard-container">
      <h2 class="neon-text-pink">Employee Task Board</h2>

      <div class="issues-grid">
        <div *ngFor="let issue of assignedIssues" class="glass-card issue-card">
          <div class="issue-header">
            <h4>{{ issue.title }}</h4>
            <span class="status-badge" [ngClass]="issue.status.toLowerCase()">{{ issue.status }}</span>
          </div>
          
          <div class="issue-body">
            <p><strong>Resident:</strong> {{ issue.reportedBy?.fullName }}</p>
            <p class="description">{{ issue.description }}</p>
            <div *ngIf="issue.imageUrl" class="image-preview">
               <img [src]="'http://localhost:8080/uploads/' + issue.imageUrl" alt="Issue Image">
            </div>
            <p class="location">📍 {{ issue.latitude.toFixed(4) }}, {{ issue.longitude.toFixed(4) }}</p>
          </div>

          <div class="issue-actions">
            <label>Update Status:</label>
            <select [ngModel]="issue.status" (ngModelChange)="onStatusChange(issue.id, $event)">
              <option value="ASSIGNED">Assigned</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
        </div>

        <div *ngIf="assignedIssues.length === 0" class="no-data">
          <p>No issues assigned to you yet. Great job!</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .issues-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 2rem; }
    .issue-card { padding: 1.5rem; display: flex; flex-direction: column; }
    .issue-header { display: flex; justify-content: space-between; margin-bottom: 1rem; }
    .issue-body { flex: 1; margin-bottom: 1.5rem; }
    .description { color: var(--text-secondary); margin: 0.5rem 0; font-style: italic; }
    .image-preview img { width: 100%; border-radius: 8px; margin: 1rem 0; border: 1px solid rgba(255,255,255,0.1); }
    .location { font-size: 0.85rem; color: var(--neon-cyan); }
    .issue-actions { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 1rem; display: flex; align-items: center; gap: 1rem; }
    select { background: #1a1a1a; color: #fff; border: 1px solid var(--neon-pink); padding: 0.4rem; border-radius: 4px; flex: 1; }
    .status-badge { padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: bold; }
    .assigned { color: var(--neon-cyan); border: 1px solid var(--neon-cyan); }
    .resolved { color: var(--neon-green); border: 1px solid var(--neon-green); }
    .no-data { text-align: center; grid-column: 1 / -1; padding: 5rem; color: var(--text-secondary); }
  `]
})
export class EmployeeDashboardComponent implements OnInit {
  assignedIssues: any[] = [];

  constructor(private issueService: IssueService, private auth: AuthService) {}

  ngOnInit() {
    this.loadAssignedIssues();
  }

  loadAssignedIssues() {
    const user = this.auth.getUser();
    if (user) {
      this.issueService.getEmployeeIssues(user.id).subscribe(issues => this.assignedIssues = issues);
    }
  }

  onStatusChange(issueId: number, newStatus: string) {
    this.issueService.updateStatus(issueId, newStatus).subscribe({
      next: () => {
        alert('Status updated successfully!');
        this.loadAssignedIssues();
      },
      error: () => alert('Failed to update status')
    });
  }
}
