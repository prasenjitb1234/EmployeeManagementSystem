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
  editId = signal<number | null>(null);

  form = new FormGroup({
    deptName: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  constructor() {
    this.departmentService.getAll().subscribe({
      next: (data) => this.departments.set(data),
      error: (err) => console.error(err),
    });
  }

  saveDepartment() {
    if (this.form.invalid) return;

    const id = this.editId();
    const body = this.form.getRawValue();

    if (id === null) {
      this.departmentService.create(body).subscribe({
        next: (saved) => {
          this.departments.update((list) => [...list, saved]);
          this.cancelEdit();
        },
        error: (err) => console.error(err),
      });
    } else {
      this.departmentService.update(id, body).subscribe({
        next: (updated) => {
          this.departments.update((list) => list.map((d) => (d.deptId === id ? updated : d)));
          this.cancelEdit();
        },
        error: (err) => console.error(err),
      });
    }
  }

  editDepartment(department: Department) {
    this.editId.set(department.deptId!);
    this.form.setValue({ deptName: department.deptName });
  }

  cancelEdit() {
    this.editId.set(null);
    this.form.reset();
  }

  deleteDepartment(deptId: number) {
    if (!confirm('Delete this department?')) return;

    this.departmentService.delete(deptId).subscribe({
      next: () => {
        this.departments.update((list) => list.filter((d) => d.deptId !== deptId));
        if (this.editId() === deptId) this.cancelEdit();
      },
      error: (err) => console.error(err),
    });
  }
}