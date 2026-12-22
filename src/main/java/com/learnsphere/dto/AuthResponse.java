package com.learnsphere.dto;

public class AuthResponse {

    private Long id;
    private String username;
    private String message;
    private String accessToken;
    private String tokenType;

    public AuthResponse(Long id, String username, String message) {
        this.id = id;
        this.username = username;
        this.message = message;
    }

    public AuthResponse(Long id, String username, String message,
                        String accessToken) {
        this.id = id;
        this.username = username;
        this.message = message;
        this.accessToken = accessToken;
        this.tokenType = "Bearer";
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getMessage() {
        return message;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public String getTokenType() {
        return tokenType;
    }
}
