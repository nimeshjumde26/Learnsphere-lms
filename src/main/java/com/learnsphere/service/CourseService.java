package com.learnsphere.service;

import com.learnsphere.dto.CourseRequest;
import com.learnsphere.entity.Course;
import com.learnsphere.entity.Enrollment;
import com.learnsphere.entity.User;
import com.learnsphere.repository.CourseRepository;
import com.learnsphere.repository.EnrollmentRepository;
import com.learnsphere.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final EnrollmentRepository enrollmentRepository;

    public CourseService(
            CourseRepository courseRepository,
            UserRepository userRepository,
            EnrollmentRepository enrollmentRepository) {

        this.courseRepository = courseRepository;
        this.userRepository = userRepository;
        this.enrollmentRepository = enrollmentRepository;
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    @Transactional
    public Course createCourse(CourseRequest request, String username) {

        User instructor = getInstructor(username);
        validateCourse(request);

        Course course = new Course();
        course.setName(request.getName().trim());
        course.setDescription(request.getDescription());
        course.setInstructor(instructor);

        return courseRepository.save(course);
    }

    @Transactional(readOnly = true)
    public List<Course> getInstructorCourses(String username) {

        User instructor = getInstructor(username);

        return courseRepository.findByInstructorId(instructor.getId());
    }

    @Transactional
    public Course updateCourse(
            Long courseId, CourseRequest request, String username) {

        User instructor = getInstructor(username);
        validateCourse(request);

        Course course = getOwnedCourse(courseId, instructor.getId());

        course.setName(request.getName().trim());
        course.setDescription(request.getDescription());

        return courseRepository.save(course);
    }

    // Safely delete a course without deleting enrollment history
    @Transactional
    public void deleteCourse(Long courseId, String username) {

        User instructor = getInstructor(username);

        Course course = getOwnedCourse(courseId, instructor.getId());

        List<Enrollment> enrollments =
                enrollmentRepository.findByCourseId(courseId);

        if (!enrollments.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cannot delete this course because students are enrolled"
            );
        }

        courseRepository.delete(course);
    }

    private User getInstructor(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        if (!"ROLE_INSTRUCTOR".equals(user.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only instructors can manage courses");
        }

        return user;
    }

    private Course getOwnedCourse(Long courseId, Long instructorId) {

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Course not found"));

        if (course.getInstructor() == null ||
                !course.getInstructor().getId().equals(instructorId)) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You cannot manage another instructor's course");
        }

        return course;
    }

    private void validateCourse(CourseRequest request) {

        if (request.getName() == null ||
                request.getName().isBlank() ||
                request.getDescription() == null ||
                request.getDescription().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Course name and description are required");
        }
    }
}
