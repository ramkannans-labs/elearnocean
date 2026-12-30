package com.elearnocean.service;

import com.elearnocean.model.UserProfile;
import com.elearnocean.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class UserProfileService {

    @Autowired
    private UserProfileRepository userProfileRepository;

    public UserProfile getProfileByEmail(String email) {
        return userProfileRepository.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("User profile not found"));
    }

    public UserProfile saveProfile(UserProfile profile) {
        if (profile.getResumeUrl() != null && !profile.getResumeUrl().toLowerCase().endsWith(".pdf")) {
            throw new RuntimeException("Resume must be in PDF format.");
        }
        profile.setUpdatedAt(LocalDateTime.now());
        return userProfileRepository.save(profile);
    }
}
