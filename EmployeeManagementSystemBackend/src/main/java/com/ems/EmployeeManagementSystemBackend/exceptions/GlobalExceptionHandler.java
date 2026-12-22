package com.ems.EmployeeManagementSystemBackend.exceptions;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<String> handleNotFound(ResourceNotFoundException ex) {
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
	}
	@ExceptionHandler(DataIntegrityViolationException.class)
	public ResponseEntity<String> handleConflict(DataIntegrityViolationException ex) {
	    String cause = ex.getMostSpecificCause().getMessage();
	    System.out.println(cause);
	    return ResponseEntity.status(HttpStatus.CONFLICT)
	            .body("Database constraint violated: " + cause);
	}
}
