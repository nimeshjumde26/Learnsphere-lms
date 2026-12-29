package com.learnsphere.controller;

import com.learnsphere.dto.CourseRequest;
import com.learnsphere.dto.CourseStudentResponse;
import com.learnsphere.entity.Course;
import com.learnsphere.entity.Enrollment;
import com.learnsphere.service.CourseService;
import com.learnsphere.service.EnrollmentService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CourseController {

    private final CourseService courseService;
    private final EnrollmentService enrollmentService;

    public CourseController(
            CourseService courseService,
            EnrollmentService enrollmentService) {
        this.courseService = courseService;
        this.enrollmentService = enrollmentService;
    }

    // Public course catalogue
    @GetMapping("/courses")
    public List<Course> getCourses() {
        return courseService.getAllCourses();
    }

    // Instructor creates own course
    @PostMapping("/courses")
    public Course addCourse(
            @RequestBody CourseRequest request,
            Authentication authentication) {

        return courseService.createCourse(
                request,
                authentication.getName()
        );
    }

    // Instructor views own courses
    @GetMapping("/instructor/courses")
    public List<Course> getMyTeachingCourses(
            Authentication authentication) {

        return courseService.getInstructorCourses(
                authentication.getName()
        );
    }

    // Instructor views students enrolled in own course
    @GetMapping("/instructor/courses/{courseId}/students")
    public List<CourseStudentResponse> getCourseStudents(
            @PathVariable Long courseId,
            Authentication authentication) {

        return enrollmentService.getCourseStudents(
                courseId,
                authentication.getName()
        );
    }

    // Instructor updates own course
    @PutMapping("/instructor/courses/{courseId}")
    public Course updateCourse(
            @PathVariable Long courseId,
            @RequestBody CourseRequest request,
            Authentication authentication) {

        return courseService.updateCourse(
                courseId,
                request,
                authentication.getName()
        );
    }

    // Instructor deletes own course
    @DeleteMapping("/instructor/courses/{courseId}")
    public String deleteCourse(
            @PathVariable Long courseId,
            Authentication authentication) {

        courseService.deleteCourse(
                courseId,
                authentication.getName()
        );

        return "Course deleted successfully";
    }

    // Student learning endpoints
    @GetMapping("/enrollments/me")
    public List<Enrollment> getMyEnrollments(
            Authentication authentication) {

        return enrollmentService.getUserEnrollments(
                authentication.getName()
        );
    }

    @PostMapping("/enrollments/{courseId}")
    public Enrollment enroll(
            @PathVariable Long courseId,
            Authentication authentication) {

        return enrollmentService.enroll(
                authentication.getName(), courseId
        );
    }

    @PostMapping("/enrollments/complete/{enrollmentId}")
    public Enrollment complete(
            @PathVariable Long enrollmentId,
            Authentication authentication) {

        return enrollmentService.markCompleted(
                enrollmentId, authentication.getName()
        );
    }
}
