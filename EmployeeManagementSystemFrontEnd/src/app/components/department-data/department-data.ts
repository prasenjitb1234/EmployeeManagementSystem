import { Component, inject, signal } from '@angular/core';
import { DepartmentService } from '../../services/department-service';
import { Department } from '../../interfaces/department';

@Component({
  imports: [],
  selector: 'app-department-data',
  styleUrl: './department-data.css',
  templateUrl: './department-data.html',
})
export class DepartmentData {

  private departmentService = inject(DepartmentService);
  departments = signal<Department[]>([]);

  constructor(){
    this.departmentService.getAll().subscribe({
      next: data => this.departments.set(data),
      error: err => console.error(err),
    })
  }



}
