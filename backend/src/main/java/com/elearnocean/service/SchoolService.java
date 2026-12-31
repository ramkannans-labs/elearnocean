package com.elearnocean.service;

import com.elearnocean.model.School;
import com.elearnocean.repository.SchoolRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class SchoolService {

    @Autowired
    private SchoolRepository schoolRepository;

    public List<School> getApprovedSchools() {
        return schoolRepository.findByIsApprovedTrue();
    }

    public List<School> getPendingModeration() {
        return schoolRepository.findByIsApprovedFalse();
    }

    public School getById(java.util.UUID id) {
        return schoolRepository.findById(id).orElseThrow(() -> new RuntimeException("School not found"));
    }

    public School submitSchool(School school) {
        if (school.getFilePath() == null || !school.getFilePath().toLowerCase().endsWith(".pdf")) {
            throw new RuntimeException("Only PDF files are allowed for school resources.");
        }
        school.setIsApproved(false);
        return schoolRepository.save(school);
    }

    public School approveSchool(UUID id) {
        School school = schoolRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("School resource not found"));
        school.setIsApproved(true);
        return schoolRepository.save(school);
    }

    public void deleteSchool(UUID id) {
        schoolRepository.deleteById(id);
    }
}
