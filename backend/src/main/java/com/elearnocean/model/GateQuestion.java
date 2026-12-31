package com.elearnocean.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * GATE exam question bank. Supports MCQ, MSQ (multiple-select) and NAT
 * (numerical answer type) questions, grouped into subjects that map to
 * the GATE paper sections (e.g., "Operating Systems", "Engineering Mathematics").
 *
 * Options and answers are stored as JSON strings in the database and are
 * exposed to the frontend through simple accessor helpers (getOptionsList,
 * getAnswerIndices) defined below.
 */
@Entity
@Table(name = "gate_questions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GateQuestion {

    public enum QuestionType { MCQ, MSQ, NAT }

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String subject; // e.g., "Operating Systems", "Signals & Systems"

    @Enumerated(EnumType.STRING)
    @Column(name = "question_type", nullable = false, length = 8)
    private QuestionType questionType = QuestionType.MCQ;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String questionText;

    /** JSON array of option strings, e.g. ["2", "4", "6", "8"]. Null for NAT questions. */
    @Column(name = "options_json", columnDefinition = "TEXT")
    private String optionsJson;

    /** JSON array of correct option indices, e.g. [0,2] for MSQ; for NAT: [0]. */
    @Column(name = "answer_json", nullable = false, columnDefinition = "TEXT")
    private String answerJson;

    /** For NAT questions: the numerical answer. */
    @Column(name = "nat_answer")
    private Double natAnswer;

    /** Tolerance range for NAT answers, e.g. 0.01 allows 3.99-4.01 for answer 4.0. */
    @Column(name = "tolerance")
    private Double tolerance;

    @Column(name = "difficulty_level")
    private Integer difficultyLevel = 2; // 1 easy, 2 medium, 3 hard

    @Column(name = "marks")
    private Integer marks = 1;

    @Column(name = "negative_marks")
    private Double negativeMarks = 0.0;

    @Column(name = "explanation", columnDefinition = "TEXT")
    private String explanation;

    @Column(name = "year_tag") // GATE exam year, e.g. "GATE 2023"
    private String yearTag;

    @Column(name = "is_approved", nullable = false, columnDefinition = "boolean default false")
    private boolean isApproved = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    // Explicit getter/setter for boolean field to avoid Lombok is/set naming ambiguity
    public boolean getIsApproved() {
        return isApproved;
    }

    public void setIsApproved(boolean isApproved) {
        this.isApproved = isApproved;
    }

    /** Simple JSON array -> list parser (avoids pulling in a full JSON library). */
    @Transient
    public List<String> getOptionsList() {
        return parseStringArray(optionsJson);
    }

    @Transient
    public List<Integer> getAnswerIndices() {
        return parseIntArray(answerJson);
    }

    private static List<String> parseStringArray(String json) {
        List<String> out = new java.util.ArrayList<>();
        if (json == null || json.trim().isEmpty()) {
            return out;
        }
        String s = json.trim();
        if (s.startsWith("[") && s.endsWith("]")) {
            s = s.substring(1, s.length() - 1).trim();
            if (!s.isEmpty()) {
                for (String part : s.split(",")) {
                    out.add(part.trim().replaceAll("^\"|\"$", ""));
                }
            }
        }
        return out;
    }

    private static List<Integer> parseIntArray(String json) {
        List<Integer> out = new java.util.ArrayList<>();
        if (json == null || json.trim().isEmpty()) {
            return out;
        }
        String s = json.trim();
        if (s.startsWith("[") && s.endsWith("]")) {
            s = s.substring(1, s.length() - 1).trim();
            if (!s.isEmpty()) {
                for (String part : s.split(",")) {
                    try {
                        out.add(Integer.parseInt(part.trim()));
                    } catch (NumberFormatException ignored) {
                    }
                }
            }
        }
        return out;
    }
}
