package com.odic.auth;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class AuthController {
    private final Map<String, Account> accounts = new ConcurrentHashMap<>();

    public AuthController() {
        accounts.put("demo@odic.com", new Account("niraj", "odic123"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        Account account = accounts.get(request.email().toLowerCase());
        if (account == null || !account.password().equals(request.password())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new ErrorResponse("The email or password is incorrect."));
        }

        return ResponseEntity.ok(new LoginResponse(request.email(), account.name(), "demo-session-token"));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        String normalizedEmail = request.email().toLowerCase();
        if (accounts.putIfAbsent(normalizedEmail, new Account(request.name(), request.password())) != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(new ErrorResponse("An account with this email already exists."));
        }

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new LoginResponse(normalizedEmail, request.name(), "demo-session-token"));
    }

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password) {}

        public record RegisterRequest(
            @NotBlank String name,
            @NotBlank @Email String email,
            @NotBlank String password) {}

    public record LoginResponse(String email, String name, String token) {}

    public record ErrorResponse(String message) {}

    private record Account(String name, String password) {}
}