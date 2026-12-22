import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { Employee } from '../../interfaces/employee';

@Component({
  imports: [],
  selector: 'app-employee-data',
  styleUrl: './employee-data.css',
  templateUrl: './employee-data.html',
})
export class EmployeeData {

  private employeeService = inject(EmployeeService);
  employees = signal<Employee[]>([]);

  constructor(){
    this.employeeService.getAll().subscribe({
      next: data => this.employees.set(data),
      error: err => console.error(err),
    })
  }


}
