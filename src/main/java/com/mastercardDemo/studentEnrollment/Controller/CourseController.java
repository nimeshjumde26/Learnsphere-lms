package com.mastercardDemo.studentEnrollment.Controller;

import com.mastercardDemo.studentEnrollment.EnrollmentService.EnrollmentService;
import com.mastercardDemo.studentEnrollment.Entity.Course;
import com.mastercardDemo.studentEnrollment.Entity.Enrollment;
import com.mastercardDemo.studentEnrollment.Repository.CourseRepository;
import com.mastercardDemo.studentEnrollment.Repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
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

    @Autowired
    private EnrollmentRepository enrollmentRepo;

    @GetMapping("/courses")
    public List<Course> getCourses() {
        return courseRepo.findAll();
    }

    @PostMapping("/courses")
    public Course addCourse(@RequestBody Course course) {
        return courseRepo.save(course);
    }


    @GetMapping("/enrollments/user/{userId}")
    public List<Enrollment> getUserEnrollments(@PathVariable Long userId) {
        return enrollmentRepo.findByUserId(userId);
    }

    @PostMapping("/enrollments/{userId}/{courseId}")
    public Enrollment enroll(@PathVariable Long userId, @PathVariable Long courseId) {
        return enrollmentService.enroll(userId, courseId);
    }

    @PostMapping("/enrollments/complete/{enrollmentId}")
    public Enrollment complete(@PathVariable Long enrollmentId) {
        return enrollmentService.markCompleted(enrollmentId);
    }
}