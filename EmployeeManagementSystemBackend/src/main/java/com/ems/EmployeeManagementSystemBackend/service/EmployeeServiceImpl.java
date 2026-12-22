package com.ems.EmployeeManagementSystemBackend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ems.EmployeeManagementSystemBackend.exceptions.ResourceNotFoundException;
import com.ems.EmployeeManagementSystemBackend.models.Employee;
import com.ems.EmployeeManagementSystemBackend.repository.EmployeeRepo;

@Service
public class EmployeeServiceImpl implements EmployeeService {

	@Autowired
	private EmployeeRepo employeeRepo;

	@Autowired
	private DepartmentService departmentService;

	@Override
	public List<Employee> getAllEmployees() {

		return employeeRepo.findAll();
	}

//	@Override
//	public Employee saveEmployee(Employee employee) {
//
//		return employeeRepo.save(employee);
//	}

	// save employee

	@Override
	public Employee saveEmployee(Employee employee) {
		employee.setEmpId(null);
		employee.setDepartment(departmentService.getDepartmentById(employee.getDepartment().getDeptId()));
		return employeeRepo.save(employee);
	}

	// get emp by id
	@Override
	public Employee getEmployeeById(Integer empId) {

		return employeeRepo.findById(empId)
				.orElseThrow(() -> new ResourceNotFoundException("Employee Not Found with ID: " + empId));
	}

	@Override
	public Employee updateEmployeeById(Integer empId, Employee employee) {

		Employee existingEmployee = employeeRepo.findById(empId)
				.orElseThrow(() -> new ResourceNotFoundException("Employee Not Found with ID: " + empId));

		existingEmployee.setFirstName(employee.getFirstName());
		existingEmployee.setLastName(employee.getLastName());
		existingEmployee.setEmail(employee.getEmail());
		existingEmployee.setDesignation(employee.getDesignation());
		existingEmployee.setLocation(employee.getLocation());
		existingEmployee.setSalary(employee.getSalary());
		existingEmployee.setJoiningDate(employee.getJoiningDate());
		existingEmployee.setDepartment(departmentService.getDepartmentById(employee.getDepartment().getDeptId()));

		return employeeRepo.save(existingEmployee);
	}

	@Override
	public void deleteEmployeeById(Integer empId) {

		Employee existingEmployee = employeeRepo.findById(empId)
				.orElseThrow(() -> new ResourceNotFoundException("Employee Not Found with ID: " + empId));

		employeeRepo.delete(existingEmployee);
	}

}
