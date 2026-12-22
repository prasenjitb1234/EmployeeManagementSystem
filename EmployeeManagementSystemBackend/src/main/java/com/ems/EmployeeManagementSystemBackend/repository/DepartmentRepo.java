package com.ems.EmployeeManagementSystemBackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ems.EmployeeManagementSystemBackend.models.Department;

@Repository
public interface DepartmentRepo extends JpaRepository<Department, Integer>{

}
