package com.citybeacon.repository;

import com.citybeacon.model.Issue;
import com.citybeacon.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface IssueRepository extends JpaRepository<Issue, Long> {
    List<Issue> findByReportedBy(User user);
    List<Issue> findByAssignedTo(User employee);
}
