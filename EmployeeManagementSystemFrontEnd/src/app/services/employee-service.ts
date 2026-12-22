import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../interfaces/employee';

@Service()
export class EmployeeService {

    private http = inject(HttpClient);

    private baseUrl = 'http://localhost:8080/api';

    getAll(): Observable<Employee[]>{
        return this.http.get<Employee[]>(`${this.baseUrl}/employees`);
    }


}
