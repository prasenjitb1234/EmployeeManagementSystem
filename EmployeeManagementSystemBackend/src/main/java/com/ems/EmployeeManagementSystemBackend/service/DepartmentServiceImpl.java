package com.ems.EmployeeManagementSystemBackend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ems.EmployeeManagementSystemBackend.exceptions.ResourceNotFoundException;
import com.ems.EmployeeManagementSystemBackend.models.Department;
import com.ems.EmployeeManagementSystemBackend.repository.DepartmentRepo;

@Service
public class DepartmentServiceImpl implements DepartmentService {

	@Autowired
	private DepartmentRepo departmentRepo;

	@Override
	public List<Department> getAllDepartments() {

		return departmentRepo.findAll();
	}

	@Override
	public Department saveDepartment(Department department) {

		return departmentRepo.save(department);
	}

	@Override
	public Department getDepartmentById(Integer deptId) {

		return departmentRepo.findById(deptId)
				.orElseThrow(() -> new ResourceNotFoundException("Department Not Found with ID: " + deptId));
	}

	@Override
	public Department updateDepartmentById(Integer deptId, Department department) {

		Department existingDepartment = departmentRepo.findById(deptId)
				.orElseThrow(() -> new ResourceNotFoundException("Department Not Found with ID: " + deptId));

		existingDepartment.setDeptName(department.getDeptName());

		return departmentRepo.save(existingDepartment);
	}

	@Override
	public void deleteDepartmentById(Integer deptId) {
		
		Department existingDepartment = departmentRepo.findById(deptId)
				.orElseThrow(() -> new ResourceNotFoundException("Department Not Found with ID: " + deptId));
		departmentRepo.delete(existingDepartment);
		
	}

}
