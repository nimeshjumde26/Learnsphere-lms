
package com.learnsphere.dto;

public class AuthResponse {

    private Long id;
    private String username;
    private String message;
    private String accessToken;
    private String refreshToken;
    private String tokenType;

    // Registration response
    public AuthResponse(Long id, String username, String message) {
        this.id = id;
        this.username = username;
        this.message = message;
    }

    // Login response
    public AuthResponse(Long id, String username, String message,
                        String accessToken, String refreshToken) {
        this.id = id;
        this.username = username;
        this.message = message;
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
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

    public String getRefreshToken() {
        return refreshToken;
    }

    public String getTokenType() {
        return tokenType;
    }
}
