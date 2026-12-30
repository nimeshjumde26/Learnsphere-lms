
package com.learnsphere.service;

import com.learnsphere.dto.AuthResponse;
import com.learnsphere.dto.InstructorApplicationResponse;
import com.learnsphere.dto.InstructorRegisterRequest;
import com.learnsphere.dto.LoginRequest;
import com.learnsphere.dto.RegisterRequest;
import com.learnsphere.dto.RefreshRequest;
import com.learnsphere.entity.User;
import com.learnsphere.exception.InvalidCredentialsException;
import com.learnsphere.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;
    private final InstructorApplicationService instructorApplicationService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            RefreshTokenService refreshTokenService,
            InstructorApplicationService instructorApplicationService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.refreshTokenService = refreshTokenService;
        this.instructorApplicationService = instructorApplicationService;
    }

    // Student registration
    @Transactional
    public AuthResponse register(RegisterRequest request) {

        if (request.getUsername() == null ||
                request.getUsername().isBlank() ||
                request.getPassword() == null ||
                request.getPassword().isBlank()) {

            throw new IllegalArgumentException(
                    "Username and password are required");
        }

        String username = request.getUsername().trim();

        if (userRepository.findByUsername(username).isPresent()) {
            throw new IllegalArgumentException("Username already exists");
        }

        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("ROLE_STUDENT");

        User savedUser = userRepository.save(user);

        return new AuthResponse(
                savedUser.getId(),
                savedUser.getUsername(),
                "Registration successful"
        );
    }

    // Separate instructor registration
    @Transactional
    public InstructorApplicationResponse registerInstructor(
            InstructorRegisterRequest request) {

        if (request.getUsername() == null ||
                request.getUsername().isBlank() ||
                request.getPassword() == null ||
                request.getPassword().isBlank()) {

            throw new IllegalArgumentException(
                    "Username and password are required");
        }

        String username = request.getUsername().trim();

        if (userRepository.findByUsername(username).isPresent()) {
            throw new IllegalArgumentException("Username already exists");
        }

        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("ROLE_PENDING_INSTRUCTOR");

        User savedUser = userRepository.save(user);

        return instructorApplicationService.registerApplication(
                savedUser,
                request
        );
    }

    // Login
    public AuthResponse login(LoginRequest request) {

        if (request.getUsername() == null ||
                request.getUsername().isBlank() ||
                request.getPassword() == null ||
                request.getPassword().isBlank()) {

            throw new InvalidCredentialsException("Invalid credentials");
        }

        User user = userRepository.findByUsername(
                        request.getUsername().trim())
                .orElseThrow(() ->
                        new InvalidCredentialsException("Invalid credentials"));

        if (!passwordEncoder.matches(
                request.getPassword(), user.getPassword())) {

            throw new InvalidCredentialsException("Invalid credentials");
        }

        // Block pending instructors until admin approval
        if ("ROLE_PENDING_INSTRUCTOR".equals(user.getRole())) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Your instructor application is pending admin approval. " +
                            "Please try logging in again after your application is approved."
            );
        }

        String accessToken = jwtService.generateToken(
                user.getUsername(),
                user.getRole()
        );

        String refreshToken = refreshTokenService.createRefreshToken(user);

        return new AuthResponse(
                user.getId(),
                user.getUsername(),
                "Login successful",
                accessToken,
                refreshToken
        );
    }

    // Refresh token
    @Transactional
    public AuthResponse refresh(RefreshRequest request) {

        if (request.getRefreshToken() == null ||
                request.getRefreshToken().isBlank()) {

            throw new IllegalArgumentException(
                    "Refresh token is required");
        }

        var oldToken = refreshTokenService.validateRefreshToken(
                request.getRefreshToken()
        );

        User user = oldToken.getUser();

        refreshTokenService.revokeRefreshToken(
                request.getRefreshToken()
        );

        String newAccessToken = jwtService.generateToken(
                user.getUsername(),
                user.getRole()
        );

        String newRefreshToken =
                refreshTokenService.createRefreshToken(user);

        return new AuthResponse(
                user.getId(),
                user.getUsername(),
                "Token refreshed successfully",
                newAccessToken,
                newRefreshToken
        );
    }

    // Logout
    public void logout(RefreshRequest request) {

        refreshTokenService.revokeRefreshToken(
                request.getRefreshToken()
        );
    }
}
