                                                                                                                                                                                 
package com.example.demo.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.Modal.Customer;
import com.example.demo.Repository.CustomerRepository;

@Service
public class CustomerService {

    private final CustomerRepository customerRepo;

    public CustomerService(CustomerRepository customerRepo) {
        this.customerRepo = customerRepo;
    }

    // Get all menu items
    public List<Customer> getAllItems() {
        return customerRepo.findAll();
    }

    // Get menu item by ID
    public Optional<Customer> getItemById(Long id) {
        return customerRepo.findById(id);
    }

    // Add menu item
    public Customer addItem(Customer customer) {
        return customerRepo.save(customer);
    }

    // Update menu item
    public Optional<Customer> updateItem(
            Long id, Customer newData) {

        return customerRepo.findById(id).map(existing -> {
            existing.setName(newData.getName());
            existing.setCategory(newData.getCategory());
            existing.setPrice(newData.getPrice());
            
            return customerRepo.save(existing);
        });
    }

    // Delete menu item
    public boolean deleteItem(Long id) {
        if (!customerRepo.existsById(id)) {
            return false;
        }

        customerRepo.deleteById(id);
        return true;
    }
}