 package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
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

import com.example.demo.Modal.Customer;
import com.example.demo.Service.CustomerService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/menu-items")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    // Get all menu items
    @GetMapping
    public ResponseEntity<List<Customer>> getAllItems() {
        return ResponseEntity.ok(customerService.getAllItems());
    }

    // Get menu item by ID
    @GetMapping("/{id}")
    public ResponseEntity<Customer> getItemById(
            @PathVariable Long id) {
        return customerService.getItemById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Add menu item
    @PostMapping
    public ResponseEntity<Customer> addItem(
            @RequestBody Customer customer) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(customerService.addItem(customer));
    }

    // Update menu item
    @PutMapping("/{id}")
    public ResponseEntity<Customer> updateItem(
            @PathVariable Long id,
            @RequestBody Customer customer) {
        return customerService.updateItem(id, customer)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete menu item
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteItem(
            @PathVariable Long id) {
        if (customerService.deleteItem(id)) {
            return ResponseEntity.ok("Menu item deleted successfully");
        }
        return ResponseEntity.notFound().build();
    }
}