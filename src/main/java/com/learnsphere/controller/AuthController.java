package com.learnsphere.controller;

import com.learnsphere.dto.AuthResponse;
import com.learnsphere.dto.LoginRequest;
import com.learnsphere.dto.RegisterRequest;
import com.learnsphere.service.AuthService;
import org.springframework.web.bind.annotation.*;
import com.learnsphere.dto.RefreshRequest;
import com.learnsphere.dto.InstructorRegisterRequest;
import com.learnsphere.dto.InstructorApplicationResponse;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public AuthResponse register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/refresh")
    public AuthResponse refresh(@RequestBody RefreshRequest request) {
        return authService.refresh(request);
    }

    @PostMapping("/logout")
    public String logout(@RequestBody RefreshRequest request) {
        authService.logout(request);
        return "Logout successful";
    }

    @PostMapping("/instructor/register")
    public InstructorApplicationResponse registerInstructor(
            @RequestBody InstructorRegisterRequest request) {

        return authService.registerInstructor(request);
    }
}
