package com.elearnocean.service;

import com.elearnocean.model.User;
import com.elearnocean.model.UserProfile;
import com.elearnocean.repository.UserRepository;
import com.elearnocean.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class UserProfileService {

    @Autowired
    private UserProfileRepository userProfileRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public UserProfile getProfileByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return userProfileRepository.findByUserEmail(email)
                .map(p -> {
                    // Ensure user reference is set
                    if (!p.getUser().getEmail().equals(user.getEmail())) {
                        p.setUser(user);
                    }
                    return p;
                })
                .orElseGet(() -> {
                    UserProfile profile = new UserProfile();
                    profile.setUser(user);
                    return userProfileRepository.save(profile);
                });
    }

    /**
     * Create or update a profile. Uses the email from the DTO to locate the
     * owning user; always returns the saved profile.
     */
    @Transactional
    public UserProfile upsertProfile(com.elearnocean.controller.UserProfileController.ProfileRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found. Register first."));

        UserProfile profile = getProfileByEmail(request.getEmail());
        profile.setFullName(request.getFullName());
        profile.setHeadline(request.getHeadline());
        profile.setBio(request.getBio());
        profile.setCollegeName(request.getCollegeName());
        profile.setDepartment(request.getDepartment());
        profile.setGraduationYear(request.getGraduationYear());
        profile.setPhoneNumber(request.getPhoneNumber());
        profile.setLinkedinUrl(request.getLinkedinUrl());
        profile.setGithubUrl(request.getGithubUrl());

        if (request.getResumeUrl() != null && !request.getResumeUrl().toLowerCase().endsWith(".pdf")) {
            throw new RuntimeException("Resume must be in PDF format.");
        }
        profile.setResumeUrl(request.getResumeUrl());
        profile.setUpdatedAt(LocalDateTime.now());

        return userProfileRepository.save(profile);
    }
}