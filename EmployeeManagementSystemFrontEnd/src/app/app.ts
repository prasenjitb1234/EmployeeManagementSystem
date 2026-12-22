import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeData } from './components/employee-data/employee-data';
import { DepartmentData } from './components/department-data/department-data';

@Component({
  imports: [RouterOutlet, EmployeeData, DepartmentData],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('EmployeeManagementSystemFrontEnd');
}
