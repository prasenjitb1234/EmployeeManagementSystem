package com.ems.EmployeeManagementSystemBackend.service;

import java.util.List;

import com.ems.EmployeeManagementSystemBackend.models.Department;

public interface DepartmentService {
	
	public List<Department> getAllDepartments();
	
	public Department saveDepartment(Department department);
	
	public Department getDepartmentById(Integer deptId);
	
	public Department updateDepartmentById(Integer deptId, Department department);
	
	public void deleteDepartmentById(Integer deptId);
}
