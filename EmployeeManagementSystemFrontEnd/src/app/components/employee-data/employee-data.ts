import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { EmployeeService } from '../../services/employee-service';
import { DepartmentService } from '../../services/department-service';

import { Employee } from '../../interfaces/employee';
import { Department } from '../../interfaces/department';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-employee-data',
  styleUrl: './employee-data.css',
  templateUrl: './employee-data.html',
})
export class EmployeeData {
  private employeeService = inject(EmployeeService);
  private departmentService = inject(DepartmentService);

  employees = signal<Employee[]>([]);
  departments = signal<Department[]>([]);

  editId = signal<number | null>(null);

  form = new FormGroup({
    firstName: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),

    lastName: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),

    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),

    designation: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),

    location: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),

    salary: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),

    joiningDate: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),

    departmentId: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),
  });

  constructor() {
    this.loadEmployees();
    this.loadDepartments();
  }

  // GET all employees
  loadEmployees() {
    this.employeeService.getAll().subscribe({
      next: (data) => this.employees.set(data),
      error: (err) => console.error(err),
    });
  }

  // GET all departments for dropdown
  loadDepartments() {
    this.departmentService.getAll().subscribe({
      next: (data) => this.departments.set(data),
      error: (err) => console.error(err),
    });
  }

  // CREATE / UPDATE employee
  saveEmployee() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const id = this.editId();
    const formData = this.form.getRawValue();

    const selectedDepartment = this.departments().find(
      (d) => d.deptId === Number(formData.departmentId),
    );

    if (!selectedDepartment) {
      console.error('Please select a valid department');
      return;
    }

    const body: Employee = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      designation: formData.designation,
      location: formData.location,
      salary: formData.salary,
      joiningDate: formData.joiningDate,
      department: selectedDepartment,
    };

    if (id === null) {
      // CREATE
      this.employeeService.create(body).subscribe({
        next: (saved) => {
          this.employees.update((list) => [...list, saved]);
          this.cancelEdit();
        },
        error: (err) => console.error(err),
      });
    } else {
      // UPDATE
      this.employeeService.update(id, body).subscribe({
        next: (updated) => {
          this.employees.update((list) => list.map((e) => (e.empId === id ? updated : e)));
          this.cancelEdit();
        },
        error: (err) => console.error(err),
      });
    }
  }

  // EDIT employee
  editEmployee(employee: Employee) {
    this.editId.set(employee.empId!);

    this.form.setValue({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      designation: employee.designation,
      location: employee.location,
      salary: employee.salary,
      joiningDate: employee.joiningDate,
      departmentId: String(employee.department.deptId),
    });
  }

  // CANCEL edit
  cancelEdit() {
    this.editId.set(null);
    this.form.reset({
      firstName: '',
      lastName: '',
      email: '',
      designation: '',
      location: '',
      salary: 0,
      joiningDate: '',
      departmentId: '',
    });
  }

  // DELETE employee
  deleteEmployee(empId: number) {
    if (!confirm('Delete this employee?')) {
      return;
    }

    this.employeeService.delete(empId).subscribe({
      next: () => {
        this.employees.update((list) => list.filter((e) => e.empId !== empId));

        if (this.editId() === empId) {
          this.cancelEdit();
        }
      },
      error: (err) => console.error(err),
    });
  }
}
