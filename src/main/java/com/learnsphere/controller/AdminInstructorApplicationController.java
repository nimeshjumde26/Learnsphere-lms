package com.learnsphere.controller;

import com.learnsphere.dto.InstructorApplicationResponse;
import com.learnsphere.dto.InstructorApplicationReviewRequest;
import com.learnsphere.service.InstructorApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/instructor-applications")
public class AdminInstructorApplicationController {

    private final InstructorApplicationService applicationService;

    public AdminInstructorApplicationController(
            InstructorApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @GetMapping("/pending")
    public List<InstructorApplicationResponse> getPendingApplications() {
        return applicationService.getPendingApplications();
    }

    @PostMapping("/{id}/approve")
    public InstructorApplicationResponse approve(
            @PathVariable Long id) {
        return applicationService.approve(id);
    }

    @PostMapping("/{id}/reject")
    public InstructorApplicationResponse reject(
            @PathVariable Long id,
            @RequestBody InstructorApplicationReviewRequest request) {
        return applicationService.reject(id, request);
    }
}
