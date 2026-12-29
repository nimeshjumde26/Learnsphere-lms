package com.learnsphere.dto;

import com.learnsphere.entity.InstructorApplicationStatus;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class InstructorApplicationResponse {

    private Long id;
    private String expertise;
    private Integer experience;
    private String bio;
    private InstructorApplicationStatus status;
    private String rejectionReason;
    private LocalDateTime requestedAt;
    private LocalDateTime reviewedAt;
}
