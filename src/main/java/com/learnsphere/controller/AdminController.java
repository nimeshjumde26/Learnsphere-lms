
package com.learnsphere.controller;

import com.learnsphere.dto.AdminUserResponse;
import com.learnsphere.dto.AdminCourseResponse;
import com.learnsphere.service.AdminService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // Admin views all registered users
    @GetMapping("/users")
    public List<AdminUserResponse> getAllUsers() {
        return adminService.getAllUsers();
    }

    // Admin views all courses
    @GetMapping("/courses")
    public List<AdminCourseResponse> getAllCourses() {
        return adminService.getAllCourses();
    }
}
