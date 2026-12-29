
package com.learnsphere.service;

import com.learnsphere.dto.CourseStudentResponse;
import com.learnsphere.entity.Course;
import com.learnsphere.entity.Enrollment;
import com.learnsphere.entity.User;
import com.learnsphere.repository.CourseRepository;
import com.learnsphere.repository.EnrollmentRepository;
import com.learnsphere.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class EnrollmentService {

    @Autowired
    private EnrollmentRepository enrollmentRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private CourseRepository courseRepo;

    public Enrollment enroll(String username, Long courseId) {

        User user = userRepo.findByUsername(username)
                .orElseThrow();

        Course course = courseRepo.findById(courseId)
                .orElseThrow();

        Enrollment enrollment = new Enrollment();
        enrollment.setUser(user);
        enrollment.setCourse(course);
        enrollment.setCompleted(false);

        return enrollmentRepo.save(enrollment);
    }

    public List<Enrollment> getUserEnrollments(String username) {

        User user = userRepo.findByUsername(username)
                .orElseThrow();

        return enrollmentRepo.findByUserId(user.getId());
    }

    public Enrollment markCompleted(Long enrollmentId, String username) {

        User user = userRepo.findByUsername(username)
                .orElseThrow();

        Enrollment enrollment = enrollmentRepo.findById(enrollmentId)
                .orElseThrow();

        if (!enrollment.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException(
                    "You cannot modify another user's enrollment"
            );
        }

        enrollment.setCompleted(true);

        return enrollmentRepo.save(enrollment);
    }

    // Instructor: View students enrolled in own course
    public List<CourseStudentResponse> getCourseStudents(
            Long courseId, String username) {

        User instructor = userRepo.findByUsername(username)
                .orElseThrow();

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Course not found"));

        if (course.getInstructor() == null ||
                !course.getInstructor().getId().equals(instructor.getId())) {

            throw new AccessDeniedException(
                    "You cannot view students enrolled in another instructor's course"
            );
        }

        List<Enrollment> enrollments =
                enrollmentRepo.findByCourseId(courseId);

        return enrollments.stream()
                .map(enrollment -> new CourseStudentResponse(
                        enrollment.getId(),
                        enrollment.getUser().getId(),
                        enrollment.getUser().getUsername(),
                        enrollment.isCompleted()
                ))
                .toList();
    }
}
