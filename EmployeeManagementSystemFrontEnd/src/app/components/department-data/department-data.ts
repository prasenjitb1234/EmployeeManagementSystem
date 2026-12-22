import { Component, inject, signal } from '@angular/core';
import { DepartmentService } from '../../services/department-service';
import { Department } from '../../interfaces/department';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-department-data',
  styleUrl: './department-data.css',
  templateUrl: './department-data.html',
})
export class DepartmentData {
  private departmentService = inject(DepartmentService);
  departments = signal<Department[]>([]);

  constructor() {
    this.departmentService.getAll().subscribe({
      next: (data) => this.departments.set(data),
      error: (err) => console.error(err),
    });
  }

  form = new FormGroup({
    deptName: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  addDepartment() {
    if (this.form.invalid) return;

    this.departmentService.create(this.form.getRawValue()).subscribe({
      next: (saved) => {
        this.departments.update((list) => [...list, saved]);
        this.form.reset();
      },
      error: (err) => console.error(err),
    });
  }

  deleteDepartment(deptId: number) {
  if (!confirm('Delete this department?')) return;

  this.departmentService.delete(deptId).subscribe({
    next: () => this.departments.update(list => list.filter(d => d.deptId !== deptId)),
    error: err => console.error(err),
  });
}
}
