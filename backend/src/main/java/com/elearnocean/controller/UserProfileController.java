package com.elearnocean.controller;

import com.elearnocean.model.UserProfile;
import com.elearnocean.service.UserProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class UserProfileController {

    @Autowired
    private UserProfileService userProfileService;

    /**
     * Get a user's profile by email. Returns 200 with null body when no profile
     * exists yet, so the frontend can show the empty "create your profile" state
     * instead of treating a fresh account as an error.
     */
    @GetMapping("/{email}")
    public ResponseEntity<UserProfile> getProfile(@PathVariable String email) {
        return ResponseEntity.ok(userProfileService.getProfileByEmail(email));
    }

    /**
     * Create or update the profile owned by the given email. The user must
     * already exist (registered via /api/auth).
     */
    @PostMapping("/update")
    public ResponseEntity<UserProfile> updateProfile(@RequestBody ProfileRequest request) {
        return ResponseEntity.ok(userProfileService.upsertProfile(request));
    }

    /**
     * Request DTO — decouples the API contract from the JPA entity and lets the
     * service resolve the owning User from the email instead of trusting a
     * client-supplied user id.
     */
    public static class ProfileRequest {
        private String email;
        private String fullName;
        private String headline;
        private String bio;
        private String collegeName;
        private String department;
        private Integer graduationYear;
        private String phoneNumber;
        private String linkedinUrl;
        private String githubUrl;
        private String resumeUrl;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getFullName() { return fullName; }
        public void setFullName(String fullName) { this.fullName = fullName; }
        public String getHeadline() { return headline; }
        public void setHeadline(String headline) { this.headline = headline; }
        public String getBio() { return bio; }
        public void setBio(String bio) { this.bio = bio; }
        public String getCollegeName() { return collegeName; }
        public void setCollegeName(String collegeName) { this.collegeName = collegeName; }
        public String getDepartment() { return department; }
        public void setDepartment(String department) { this.department = department; }
        public Integer getGraduationYear() { return graduationYear; }
        public void setGraduationYear(Integer graduationYear) { this.graduationYear = graduationYear; }
        public String getPhoneNumber() { return phoneNumber; }
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
        public String getLinkedinUrl() { return linkedinUrl; }
        public void setLinkedinUrl(String linkedinUrl) { this.linkedinUrl = linkedinUrl; }
        public String getGithubUrl() { return githubUrl; }
        public void setGithubUrl(String githubUrl) { this.githubUrl = githubUrl; }
        public String getResumeUrl() { return resumeUrl; }
        public void setResumeUrl(String resumeUrl) { this.resumeUrl = resumeUrl; }
    }
}
