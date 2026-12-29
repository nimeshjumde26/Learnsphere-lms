package com.learnsphere.dto;

import lombok.Data;

@Data
public class InstructorRegisterRequest {

    private String username;
    private String password;
    private String expertise;
    private Integer experience;
    private String bio;
}
