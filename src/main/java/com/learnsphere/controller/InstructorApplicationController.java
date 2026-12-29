package com.learnsphere.controller;

import com.learnsphere.dto.InstructorApplicationRequest;
import com.learnsphere.dto.InstructorApplicationResponse;
import com.learnsphere.service.InstructorApplicationService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/instructor-applications")
public class InstructorApplicationController {

    private final InstructorApplicationService applicationService;

    public InstructorApplicationController(
            InstructorApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    public InstructorApplicationResponse apply(
            @RequestBody InstructorApplicationRequest request,
            Authentication authentication) {

        return applicationService.apply(
                authentication.getName(),
                request
        );
    }
}
