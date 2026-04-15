package com.citybeacon.controller;

import com.citybeacon.model.Issue;
import com.citybeacon.model.User;
import com.citybeacon.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/employees")
    public List<User> getEmployees() {
        return userRepository.findByRole("EMPLOYEE");
    }
}
