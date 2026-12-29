package com.learnsphere.dto;

import lombok.Data;

@Data
public class InstructorApplicationRequest {

    private String expertise;

    private Integer experience;

    private String bio;
}
