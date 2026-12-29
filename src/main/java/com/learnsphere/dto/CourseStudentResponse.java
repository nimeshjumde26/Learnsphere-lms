package com.learnsphere.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CourseStudentResponse {

    private Long enrollmentId;
    private Long studentId;
    private String username;
    private boolean completed;
}
