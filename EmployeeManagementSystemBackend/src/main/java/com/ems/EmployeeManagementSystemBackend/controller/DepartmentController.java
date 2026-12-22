package com.ems.EmployeeManagementSystemBackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ems.EmployeeManagementSystemBackend.models.Department;
import com.ems.EmployeeManagementSystemBackend.service.DepartmentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200/")
public class DepartmentController {

	@Autowired
	private DepartmentService departmentService;

	@GetMapping("/departments")
	public List<Department> getAllDepartments() {
		return departmentService.getAllDepartments();
	}

	@PostMapping("/departments")
	public Department saveDepartment(@Valid @RequestBody Department department) {
		return departmentService.saveDepartment(department);
	}

	@GetMapping("/departments/{deptId}")
	public Department getDepartmentById(@PathVariable Integer deptId) {
		return departmentService.getDepartmentById(deptId);
	}

	@PutMapping("/departments/{deptId}")
	public Department updateDepartment(@PathVariable Integer deptId, @Valid @RequestBody Department department) {
		return departmentService.updateDepartmentById(deptId, department);
	}

	@DeleteMapping("/departments/{deptId}")
	public ResponseEntity<String> deleteDepartmentById(@PathVariable Integer deptId) {
		departmentService.deleteDepartmentById(deptId);
		return ResponseEntity.ok("Department deleted with ID: " + deptId);
	}

}
