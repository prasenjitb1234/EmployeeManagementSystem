
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../interfaces/employee';

@Service()
export class EmployeeService {

  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:8080/api';

  // GET all employees
  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}/employees`);
  }

  // GET employee by ID
  getById(empId: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.baseUrl}/employees/${empId}`);
  }

  // POST employee
  create(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.baseUrl}/employees`, employee);
  }

  // PUT employee
  update(empId: number, employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(
      `${this.baseUrl}/employees/${empId}`,
      employee
    );
  }

  // DELETE employee
  delete(empId: number): Observable<string> {
    return this.http.delete(
      `${this.baseUrl}/employees/${empId}`,
      { responseType: 'text' }
    );
  }
}
