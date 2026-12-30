package com.elearnocean.controller;

import com.elearnocean.model.User;
import com.elearnocean.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<User> register(@RequestBody User user) {
        User registered = authService.registerWithEmail(user.getEmail(), user.getPassword());
        return ResponseEntity.ok(registered);
    }

    @PostMapping("/login/otp")
    public ResponseEntity<User> loginWithOTP(@RequestBody User user) {
        User verified = authService.verifyOTP(user.getEmail(), user.getOtp());
        return ResponseEntity.ok(verified);
    }

    @PostMapping("/login/google")
    public ResponseEntity<User> loginWithGoogle(@RequestBody User user) {
        User verified = authService.loginWithGoogle(user.getEmail());
        return ResponseEntity.ok(verified);
    }

    @PostMapping("/send-otp")
    public ResponseEntity<String> sendOtp(@RequestBody User user) {
        authService.sendOTP(user.getEmail());
        return ResponseEntity.ok("OTP sent to " + user.getEmail());
    }

    @GetMapping("/me")
    public ResponseEntity<User> getCurrentUser() {
        // In real app: extract from JWT token
        // For demo, we'll use a hardcoded test email
        User user = authService.getUser("test@example.com");
        return ResponseEntity.ok(user);
    }
}