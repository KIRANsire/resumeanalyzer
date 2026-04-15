package com.citybeacon.controller;

import com.citybeacon.model.Issue;
import com.citybeacon.model.User;
import com.citybeacon.repository.IssueRepository;
import com.citybeacon.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/issues")
@CrossOrigin(origins = "http://localhost:4200")
public class IssueController {

    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/report")
    public ResponseEntity<?> reportIssue(@RequestBody Issue issue, @RequestParam Long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        issue.setReportedBy(user);
        issue.setCreatedAt(LocalDateTime.now());
        issue.setStatus("PENDING");
        return ResponseEntity.ok(issueRepository.save(issue));
    }

    @GetMapping("/user/{userId}")
    public List<Issue> getUserIssues(@PathVariable Long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        return issueRepository.findByReportedBy(user);
    }

    @GetMapping("/all")
    public List<Issue> getAllIssues() {
        return issueRepository.findAll();
    }

    @PostMapping("/assign")
    public ResponseEntity<?> assignIssue(@RequestParam Long issueId, @RequestParam Long employeeId) {
        Issue issue = issueRepository.findById(issueId).orElseThrow();
        User employee = userRepository.findById(employeeId).orElseThrow();
        issue.setAssignedTo(employee);
        issue.setStatus("IN_PROGRESS");
        return ResponseEntity.ok(issueRepository.save(issue));
    }

    @GetMapping("/employee/{employeeId}")
    public List<Issue> getEmployeeIssues(@PathVariable Long employeeId) {
        User employee = userRepository.findById(employeeId).orElseThrow();
        return issueRepository.findByAssignedTo(employee);
    }

    @PostMapping("/update-status")
    public ResponseEntity<?> updateStatus(@RequestParam Long issueId, @RequestParam String status, @RequestParam String update) {
        Issue issue = issueRepository.findById(issueId).orElseThrow();
        issue.setStatus(status);
        issue.setEmployeeUpdate(update);
        return ResponseEntity.ok(issueRepository.save(issue));
    }
}
