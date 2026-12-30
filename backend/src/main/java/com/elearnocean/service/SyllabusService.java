package com.elearnocean.service;

import com.elearnocean.model.Syllabus;
import com.elearnocean.repository.SyllabusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class SyllabusService {

    @Autowired
    private SyllabusRepository syllabusRepository;

    public List<Syllabus> getApprovedSyllabus() {
        return syllabusRepository.findByIsApprovedTrue();
    }

    public List<Syllabus> getPendingModeration() {
        return syllabusRepository.findByIsApprovedFalse();
    }

    public Syllabus submitSyllabus(Syllabus syllabus) {
        // Enforce PDF only validation
        if (syllabus.getFilePath() == null || !syllabus.getFilePath().toLowerCase().endsWith(".pdf")) {
            throw new RuntimeException("Only PDF files are allowed for syllabus/documents.");
        }
        syllabus.setIsApproved(false); // Requires admin approval
        return syllabusRepository.save(syllabus);
    }

    public Syllabus approveSyllabus(UUID id) {
        Syllabus syllabus = syllabusRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Syllabus not found"));
        syllabus.setIsApproved(true);
        return syllabusRepository.save(syllabus);
    }

    public void deleteSyllabus(UUID id) {
        syllabusRepository.deleteById(id);
    }
}
