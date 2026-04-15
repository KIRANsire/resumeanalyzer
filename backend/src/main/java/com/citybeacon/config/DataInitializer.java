package com.citybeacon.config;

import com.citybeacon.model.User;
import com.citybeacon.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                // Admin
                userRepository.save(new User(null, "admin", "admin123", "admin@citybeacon.com", "ADMIN", "System Admin"));
                
                // Employees
                userRepository.save(new User(null, "emp1", "emp123", "emp1@citybeacon.com", "EMPLOYEE", "John Doe"));
                userRepository.save(new User(null, "emp2", "emp123", "emp2@citybeacon.com", "EMPLOYEE", "Jane Smith"));
                
                // Users
                userRepository.save(new User(null, "user", "user123", "user@gmail.com", "USER", "Alan Walker"));
            }
        };
    }
}
