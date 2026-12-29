
package com.learnsphere.service;

import com.learnsphere.dto.AdminCourseResponse;
import com.learnsphere.dto.AdminUserResponse;
import com.learnsphere.entity.Course;
import com.learnsphere.entity.User;
import com.learnsphere.repository.CourseRepository;
import com.learnsphere.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    public AdminService(
            UserRepository userRepository,
            CourseRepository courseRepository) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
    }

    @Transactional(readOnly = true)
    public List<AdminUserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(this::toUserResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<AdminCourseResponse> getAllCourses() {

        return courseRepository.findAll()
                .stream()
                .map(this::toCourseResponse)
                .toList();
    }

    private AdminUserResponse toUserResponse(User user) {

        return new AdminUserResponse(
                user.getId(),
                user.getUsername(),
                user.getRole()
        );
    }

    private AdminCourseResponse toCourseResponse(Course course) {

        User instructor = course.getInstructor();

        return new AdminCourseResponse(
                course.getId(),
                course.getName(),
                course.getDescription(),
                instructor != null ? instructor.getId() : null,
                instructor != null ? instructor.getUsername() : null
        );
    }
}
