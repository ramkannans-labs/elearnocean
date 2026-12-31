package com.elearnocean.controller;

import com.elearnocean.model.GateQuestion;
import com.elearnocean.model.GateQuestion.QuestionType;
import com.elearnocean.repository.GateQuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.Year;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/gate")
@CrossOrigin(origins = "*")
public class GateQuestionController {

    @Autowired
    private GateQuestionRepository repository;

    @GetMapping
    public ResponseEntity<List<GateQuestion>> getAllApproved() {
        return ResponseEntity.ok(repository.findByIsApprovedTrue());
    }

    @GetMapping("/subject/{subject}")
    public ResponseEntity<List<GateQuestion>> getBySubject(@PathVariable String subject) {
        return ResponseEntity.ok(repository.findBySubjectAndIsApprovedTrueOrdered(subject));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<GateQuestion>> getPending() {
        return ResponseEntity.ok(repository.findByIsApprovedFalse());
    }

    @PostMapping
    public ResponseEntity<GateQuestion> createQuestion(@RequestBody GateQuestion question) {
        // Set defaults before persisting
        if (question.getYearTag() == null || question.getYearTag().isEmpty()) {
            question.setYearTag("GATE " + Year.now().getValue());
        }
        question.setIsApproved(false); // Requires admin approval
        if (question.getMarks() == null) question.setMarks(1);
        if (question.getNegativeMarks() == null) question.setNegativeMarks(0.0);
        if (question.getDifficultyLevel() == null) question.setDifficultyLevel(2);
        if (question.getAnswerJson() == null) question.setAnswerJson("[]");
        if (question.getOptionsJson() == null) question.setOptionsJson("[]");
        if (question.getNatAnswer() == null) question.setNatAnswer(0.0);
        if (question.getTolerance() == null) question.setTolerance(0.0);

        GateQuestion saved = repository.save(question);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/admin/approve/{id}")
    public ResponseEntity<GateQuestion> approveQuestion(@PathVariable UUID id) {
        return repository.findById(id)
                .map(existing -> {
                    existing.setIsApproved(true);
                    return ResponseEntity.ok(repository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<GateQuestion> updateQuestion(@PathVariable UUID id, @RequestBody GateQuestion question) {
        return repository.findById(id)
                .map(existing -> {
                    existing.setSubject(question.getSubject());
                    existing.setQuestionText(question.getQuestionText());
                    existing.setQuestionType(question.getQuestionType());
                    existing.setOptionsJson(question.getOptionsJson());
                    existing.setAnswerJson(question.getAnswerJson());
                    existing.setNatAnswer(question.getNatAnswer());
                    existing.setTolerance(question.getTolerance());
                    existing.setDifficultyLevel(question.getDifficultyLevel());
                    existing.setMarks(question.getMarks());
                    existing.setNegativeMarks(question.getNegativeMarks());
                    existing.setExplanation(question.getExplanation());
                    existing.setYearTag(question.getYearTag());
                    existing.setIsApproved(question.getIsApproved());
                    GateQuestion saved = repository.save(existing);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteQuestion(@PathVariable UUID id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}