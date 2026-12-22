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

import com.ems.EmployeeManagementSystemBackend.models.Employee;
import com.ems.EmployeeManagementSystemBackend.service.EmployeeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins="http://localhost:4200/")
public class EmployeeController {
	
	@Autowired
	private EmployeeService employeeService;
	
	@GetMapping("/employees")
	public List<Employee> getAllEmployees(){
		return employeeService.getAllEmployees();
	}
	
	@PostMapping("/employees")
	public Employee saveEmployee(@Valid @RequestBody Employee employee) {
		return employeeService.saveEmployee(employee);
	}
	
	@GetMapping("/employees/{empId}")
	public Employee getEmployeeById(@PathVariable Integer empId) {
		return employeeService.getEmployeeById(empId);
	}
	
	@PutMapping("/employees/{empId}")
	public Employee updateEmployeeById(@PathVariable Integer empId,@Valid  @RequestBody Employee employee) {
		return employeeService.updateEmployeeById(empId, employee);
	}
	
	@DeleteMapping("/employees/{empId}")
	public ResponseEntity<String> deleteEmployeeById(@PathVariable Integer empId){
		employeeService.deleteEmployeeById(empId);
		return ResponseEntity.ok("Employee Deleted with Id: "+empId);
	}
	
	
}
