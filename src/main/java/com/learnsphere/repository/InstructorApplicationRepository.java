package com.learnsphere.repository;

import com.learnsphere.entity.InstructorApplication;
import com.learnsphere.entity.InstructorApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface InstructorApplicationRepository
        extends JpaRepository<InstructorApplication, Long> {

    List<InstructorApplication> findByStatus(
            InstructorApplicationStatus status);

    Optional<InstructorApplication>
    findTopByUserIdOrderByRequestedAtDesc(Long userId);

    boolean existsByUserIdAndStatus(
            Long userId,
            InstructorApplicationStatus status);
}
