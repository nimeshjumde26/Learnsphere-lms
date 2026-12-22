
package com.learnsphere.controller;

import com.learnsphere.entity.Course;
import com.learnsphere.entity.Enrollment;
import com.learnsphere.repository.CourseRepository;
import com.learnsphere.service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class CourseController {

    @Autowired
    private CourseRepository courseRepo;

    @Autowired
    private EnrollmentService enrollmentService;

    @GetMapping("/courses")
    public List<Course> getCourses() {
        return courseRepo.findAll();
    }

    @PostMapping("/courses")
    public Course addCourse(@RequestBody Course course) {
        return courseRepo.save(course);
    }

    @GetMapping("/enrollments/me")
    public List<Enrollment> getMyEnrollments(
            Authentication authentication) {

        return enrollmentService.getUserEnrollments(
                authentication.getName());
    }

    @PostMapping("/enrollments/{courseId}")
    public Enrollment enroll(
            @PathVariable Long courseId,
            Authentication authentication) {

        return enrollmentService.enroll(
                authentication.getName(), courseId);
    }

    @PostMapping("/enrollments/complete/{enrollmentId}")
    public Enrollment complete(
            @PathVariable Long enrollmentId,
            Authentication authentication) {

        return enrollmentService.markCompleted(
                enrollmentId, authentication.getName());
    }
}
