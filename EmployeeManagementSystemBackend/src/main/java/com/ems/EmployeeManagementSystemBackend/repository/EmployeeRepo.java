package com.ems.EmployeeManagementSystemBackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ems.EmployeeManagementSystemBackend.models.Employee;

@Repository
public interface EmployeeRepo extends JpaRepository<Employee, Integer>{

}
