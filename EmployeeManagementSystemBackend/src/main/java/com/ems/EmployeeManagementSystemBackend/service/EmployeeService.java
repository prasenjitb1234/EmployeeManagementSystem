package com.ems.EmployeeManagementSystemBackend.service;

import java.util.List;

import com.ems.EmployeeManagementSystemBackend.models.Employee;

public interface EmployeeService {
	
	public List<Employee> getAllEmployees();
	
	public Employee saveEmployee(Employee empoyee);
	
	public Employee getEmployeeById(Integer empId);
	
	public Employee updateEmployeeById(Integer empId, Employee employee);
	
	public void deleteEmployeeById(Integer empId);
	
	
}
