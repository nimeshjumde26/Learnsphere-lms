package com.mastercardDemo.studentEnrollment.EnrollmentService;

import com.mastercardDemo.studentEnrollment.Entity.Course;
import com.mastercardDemo.studentEnrollment.Entity.Enrollment;
import com.mastercardDemo.studentEnrollment.Entity.User;
import com.mastercardDemo.studentEnrollment.Repository.CourseRepository;
import com.mastercardDemo.studentEnrollment.Repository.EnrollmentRepository;
import com.mastercardDemo.studentEnrollment.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EnrollmentService {

    @Autowired
    private EnrollmentRepository enrollmentRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private CourseRepository courseRepo;

    public Enrollment enroll(Long userId, Long courseId) {
        User user = userRepo.findById(userId).orElseThrow();
        Course course = courseRepo.findById(courseId).orElseThrow();

        Enrollment e = new Enrollment();
        e.setUser(user);
        e.setCourse(course);
        e.setCompleted(false);

        return enrollmentRepo.save(e);
    }


    public List<Enrollment> getUserEnrollments(Long userId) {
        return enrollmentRepo.findByUserId(userId);
    }


    public Enrollment markCompleted(Long id) {
        Enrollment e = enrollmentRepo.findById(id).orElseThrow();
        e.setCompleted(true);
        return enrollmentRepo.save(e);
    }
}