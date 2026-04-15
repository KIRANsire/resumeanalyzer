import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IssueService {
  private apiUrl = 'http://localhost:8080/api/issues';

  constructor(private http: HttpClient) { }

  reportIssue(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/report`, formData);
  }

  getUserIssues(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user/${userId}`);
  }

  getEmployeeIssues(employeeId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/employee/${employeeId}`);
  }

  getAllIssues(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  assignIssue(issueId: number, employeeId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${issueId}/assign/${employeeId}`, {});
  }

  updateStatus(issueId: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${issueId}/status?status=${status}`, {});
  }
}
