package com.citybeacon.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "issues")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Issue {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String description;
    
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String imageData; // Base64 image data

    private Double latitude;
    private Double longitude;

    private String status; // PENDING, IN_PROGRESS, RESOLVED
    
    private LocalDateTime createdAt;
    
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User reportedBy;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private User assignedTo;

    private String employeeUpdate;
}
