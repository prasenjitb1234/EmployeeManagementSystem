import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Department } from '../interfaces/department';

@Service()
export class DepartmentService {
  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:8080/api';

  getAll(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.baseUrl}/departments`);
  }

  create(department: Department): Observable<Department> {
    return this.http.post<Department>(`${this.baseUrl}/departments`, department);
  }

  delete(deptId: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/departments/${deptId}`, { responseType: 'text' });
  }

  update(deptId: number, department: Department): Observable<Department> {
    return this.http.put<Department>(`${this.baseUrl}/departments/${deptId}`, department);
  }
}
