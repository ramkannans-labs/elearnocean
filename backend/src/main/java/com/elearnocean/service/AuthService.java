package com.elearnocean.service;

import com.elearnocean.model.User;
import com.elearnocean.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Random;
import java.util.UUID;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    private final Random random = new Random();

    // Generate 6-digit OTP
    public String generateOTP() {
        return String.format("%06d", random.nextInt(1000000));
    }

    // Generate OTP and send to email (simulated)
    public void sendOTP(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() ->
            new RuntimeException("User not found"));

        String otp = generateOTP();
        user.setOtp(otp);
        user.setOtpExpiry(LocalDateTime.now().plusMinutes(5)); // 5 minute expiry
        userRepository.save(user);

        // In real app: send email with OTP
        System.out.println("Sent OTP " + otp + " to " + email + " (simulated)");
    }

    public User verifyOTP(String email, String otp) {
        User user = userRepository.findByEmail(email).orElseThrow(() ->
            new RuntimeException("User not found"));

        if (user.getOtp().equals(otp) &&
            LocalDateTime.now().isBefore(user.getOtpExpiry())) {
            user.setIsVerified(true);
            user.setOtp(null);
            user.setOtpExpiry(null);
            user.setLastLogin(LocalDateTime.now());
            return userRepository.save(user);
        }
        throw new RuntimeException("Invalid or expired OTP");
    }

    public User loginWithGoogle(String googleId) {
        return userRepository.findByProviderAndEmail("google", googleId)
                .orElseGet(() -> {
                    User user = new User();
                    user.setEmail(googleId);
                    user.setProvider("google");
                    user.setIsVerified(true);
                    user.setLastLogin(LocalDateTime.now());
                    return userRepository.save(user);
                });
    }

    public User registerWithEmail(String email, String password) {
        // Check if email exists
        if (userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        User user = new User();
        user.setEmail(email);
        user.setPassword(password);
        user.setIsVerified(true);
        user.setLastLogin(LocalDateTime.now());
        return userRepository.save(user);
    }

    public User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}