
package com.learnsphere.service;

import com.learnsphere.dto.InstructorApplicationRequest;
import com.learnsphere.dto.InstructorApplicationResponse;
import com.learnsphere.dto.InstructorApplicationReviewRequest;
import com.learnsphere.dto.InstructorRegisterRequest;
import com.learnsphere.entity.*;
import com.learnsphere.repository.InstructorApplicationRepository;
import com.learnsphere.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class InstructorApplicationService {

    private final InstructorApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    public InstructorApplicationService(
            InstructorApplicationRepository applicationRepository,
            UserRepository userRepository) {

        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
    }

    // Existing student applies to become an instructor
    @Transactional
    public InstructorApplicationResponse apply(
            String username,
            InstructorApplicationRequest request) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        if (!"ROLE_STUDENT".equals(user.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only students can apply for instructor access");
        }

        return createApplication(
                user,
                request.getExpertise(),
                request.getExperience(),
                request.getBio()
        );
    }

    // New instructor registration creates an application
    @Transactional
    public InstructorApplicationResponse registerApplication(
            User user,
            InstructorRegisterRequest request) {

        if (!"ROLE_PENDING_INSTRUCTOR".equals(user.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Invalid instructor registration account");
        }

        return createApplication(
                user,
                request.getExpertise(),
                request.getExperience(),
                request.getBio()
        );
    }

    // Shared application creation and validation
    private InstructorApplicationResponse createApplication(
            User user,
            String expertise,
            Integer experience,
            String bio) {

        if (expertise == null || expertise.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Expertise is required");
        }

        if (experience == null || experience < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Valid teaching experience is required");
        }

        if (applicationRepository.existsByUserIdAndStatus(
                user.getId(),
                InstructorApplicationStatus.PENDING)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You already have a pending application");
        }

        InstructorApplication application =
                new InstructorApplication();

        application.setUser(user);
        application.setExpertise(expertise.trim());
        application.setExperience(experience);
        application.setBio(bio);
        application.setStatus(InstructorApplicationStatus.PENDING);

        InstructorApplication saved =
                applicationRepository.save(application);

        return toResponse(saved);
    }

    // Admin views pending applications
    @Transactional(readOnly = true)
    public List<InstructorApplicationResponse> getPendingApplications() {

        return applicationRepository.findByStatus(
                        InstructorApplicationStatus.PENDING)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Admin approves application
    @Transactional
    public InstructorApplicationResponse approve(Long applicationId) {

        InstructorApplication application =
                getPendingApplication(applicationId);

        User user = application.getUser();

        user.setRole("ROLE_INSTRUCTOR");
        userRepository.save(user);

        application.setStatus(InstructorApplicationStatus.APPROVED);
        application.setReviewedAt(LocalDateTime.now());
        application.setRejectionReason(null);

        InstructorApplication saved =
                applicationRepository.save(application);

        return toResponse(saved);
    }

    // Admin rejects application
    @Transactional
    public InstructorApplicationResponse reject(
            Long applicationId,
            InstructorApplicationReviewRequest request) {

        if (request.getRejectionReason() == null ||
                request.getRejectionReason().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Rejection reason is required");
        }

        InstructorApplication application =
                getPendingApplication(applicationId);

        application.setStatus(InstructorApplicationStatus.REJECTED);
        application.setRejectionReason(
                request.getRejectionReason().trim());
        application.setReviewedAt(LocalDateTime.now());

        InstructorApplication saved =
                applicationRepository.save(application);

        return toResponse(saved);
    }

    private InstructorApplication getPendingApplication(Long id) {

        InstructorApplication application =
                applicationRepository.findById(id)
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Instructor application not found"));

        if (application.getStatus() !=
                InstructorApplicationStatus.PENDING) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This application has already been reviewed");
        }

        return application;
    }

    private InstructorApplicationResponse toResponse(
            InstructorApplication application) {

        return new InstructorApplicationResponse(
                application.getId(),
                application.getExpertise(),
                application.getExperience(),
                application.getBio(),
                application.getStatus(),
                application.getRejectionReason(),
                application.getRequestedAt(),
                application.getReviewedAt()
        );
    }
}
