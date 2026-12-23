
package com.learnsphere.service;

import com.learnsphere.dto.AuthResponse;
import com.learnsphere.dto.LoginRequest;
import com.learnsphere.dto.RegisterRequest;
import com.learnsphere.dto.RefreshRequest;
import com.learnsphere.entity.User;
import com.learnsphere.exception.InvalidCredentialsException;
import com.learnsphere.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       RefreshTokenService refreshTokenService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.refreshTokenService = refreshTokenService;
    }

    public AuthResponse register(RegisterRequest request) {

        if (request.getUsername() == null ||
                request.getUsername().isBlank() ||
                request.getPassword() == null ||
                request.getPassword().isBlank()) {

            throw new IllegalArgumentException(
                    "Username and password are required");
        }

        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            throw new IllegalArgumentException("Username already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("ROLE_STUDENT");

        User savedUser = userRepository.save(user);

        return new AuthResponse(
                savedUser.getId(),
                savedUser.getUsername(),
                "Registration successful"
        );
    }

    public AuthResponse login(LoginRequest request) {

        if (request.getUsername() == null ||
                request.getUsername().isBlank() ||
                request.getPassword() == null ||
                request.getPassword().isBlank()) {

            throw new InvalidCredentialsException("Invalid credentials");
        }

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() ->
                        new InvalidCredentialsException("Invalid credentials"));

        if (!passwordEncoder.matches(
                request.getPassword(), user.getPassword())) {

            throw new InvalidCredentialsException("Invalid credentials");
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

    public void logout(RefreshRequest request) {

        refreshTokenService.revokeRefreshToken(
                request.getRefreshToken()
        );
    }
}
