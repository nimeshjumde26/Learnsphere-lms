package com.learnsphere.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AdminCourseResponse {

    private Long id;
    private String name;
    private String description;
    private Long instructorId;
    private String instructorUsername;
}