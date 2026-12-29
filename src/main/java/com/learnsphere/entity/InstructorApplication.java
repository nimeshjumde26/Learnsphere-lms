package com.learnsphere.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "instructor_applications")
@Data
public class InstructorApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String expertise;

    @Column(nullable = false)
    private Integer experience;

    @Column(length = 1000)
    private String bio;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private InstructorApplicationStatus status;

    @Column(length = 1000)
    private String rejectionReason;

    private LocalDateTime requestedAt;

    private LocalDateTime reviewedAt;

    @PrePersist
    public void onCreate() {
        requestedAt = LocalDateTime.now();

        if (status == null) {
            status = InstructorApplicationStatus.PENDING;
        }
    }
}
