import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { IssueService } from '../../services/issue.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard-container">
      <h2 class="neon-text-cyan">Admin Command Center</h2>

      <div class="stats-grid">
        <div class="glass-card stat-item">
          <h3>{{ stats.total }}</h3>
          <p>Total Issues</p>
        </div>
        <div class="glass-card stat-item">
          <h3 class="neon-text-yellow">{{ stats.pending }}</h3>
          <p>Pending</p>
        </div>
        <div class="glass-card stat-item">
          <h3 class="neon-text-cyan">{{ stats.assigned }}</h3>
          <p>Assigned</p>
        </div>
        <div class="glass-card stat-item">
          <h3 class="neon-text-green">{{ stats.resolved }}</h3>
          <p>Resolved</p>
        </div>
      </div>

      <div class="glass-card issues-table-container">
        <h3>All Reported Issues</h3>
        <table class="neon-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Resident</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let issue of allIssues">
              <td>{{ issue.title }}</td>
              <td>{{ issue.reportedBy?.fullName }}</td>
              <td><span class="status-badge" [ngClass]="issue.status.toLowerCase()">{{ issue.status }}</span></td>
              <td>{{ issue.assignedTo?.fullName || 'Unassigned' }}</td>
              <td>
                <select *ngIf="issue.status === 'PENDING'" (change)="assignIssue(issue.id, $event)">
                  <option value="">Assign Employee...</option>
                  <option *ngFor="let emp of employees" [value]="emp.id">{{ emp.fullName }}</option>
                </select>
                <span *ngIf="issue.status !== 'PENDING'" class="neon-text-green">✔</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-bottom: 2rem; }
    .stat-item { text-align: center; padding: 1.5rem; }
    .stat-item h3 { font-size: 2rem; margin-bottom: 0.5rem; }
    .issues-table-container { padding: 1.5rem; overflow-x: auto; }
    .neon-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    .neon-table th, .neon-table td { padding: 1rem; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .neon-table th { color: var(--neon-cyan); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 1px; }
    select { background: #1a1a1a; color: #fff; border: 1px solid var(--neon-cyan); padding: 0.25rem; border-radius: 4px; }
    .status-badge { padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: bold; }
    .pending { color: #ffb800; border: 1px solid #ffb800; }
    .assigned { color: var(--neon-cyan); border: 1px solid var(--neon-cyan); }
    .resolved { color: var(--neon-green); border: 1px solid var(--neon-green); }
  `]
})
export class AdminDashboardComponent implements OnInit {
  allIssues: any[] = [];
  employees: any[] = [];
  stats = { total: 0, pending: 0, assigned: 0, resolved: 0 };

  constructor(private issueService: IssueService, private http: HttpClient) {}

  ngOnInit() {
    this.refreshData();
    this.loadEmployees();
  }

  refreshData() {
    this.issueService.getAllIssues().subscribe(issues => {
      this.allIssues = issues;
      this.calculateStats();
    });
  }

  loadEmployees() {
    this.http.get<any[]>('http://localhost:8080/api/admin/employees').subscribe(emps => this.employees = emps);
  }

  calculateStats() {
    this.stats = {
      total: this.allIssues.length,
      pending: this.allIssues.filter(i => i.status === 'PENDING').length,
      assigned: this.allIssues.filter(i => i.status === 'ASSIGNED').length,
      resolved: this.allIssues.filter(i => i.status === 'RESOLVED').length
    };
  }

  assignIssue(issueId: number, event: any) {
    const employeeId = event.target.value;
    if (!employeeId) return;

    this.issueService.assignIssue(issueId, employeeId).subscribe({
      next: () => {
        alert('Issue assigned successfully!');
        this.refreshData();
      },
      error: () => alert('Failed to assign issue')
    });
  }
}
