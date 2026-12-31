package com.elearnocean.service;

import com.elearnocean.model.GateQuestion;
import com.elearnocean.model.GateQuestion.QuestionType;
import com.elearnocean.repository.GateQuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

/**
 * GATE pillar service. Provides:
 *  - CRUD + moderation (approved / pending queue)
 *  - Mock-test generation: picks N approved questions per subject/type,
 *    assigns each question a mockTestId, returns payload for the frontend quiz.
 *  - Scoring for MCQ / MSQ / NAT with tolerance handling.
 */
@Service
public class GateQuestionService {

    @Autowired
    private GateQuestionRepository repository;

    // ---------- Approved / pending ----------
    public List<GateQuestion> getApprovedQuestions() {
        return repository.findByIsApprovedTrue();
    }

    public List<GateQuestion> getApprovedQuestionsBySubject(String subject) {
        return repository.findBySubjectAndIsApprovedTrueOrdered(subject);
    }

    public List<GateQuestion> getPendingQuestions() {
        return repository.findByIsApprovedFalse();
    }

    public GateQuestion submitQuestion(GateQuestion question) {
        if (question.getYearTag() == null || question.getYearTag().isBlank()) {
            question.setYearTag("GATE " + java.time.Year.now().getValue());
        }
        question.setIsApproved(false);
        if (question.getMarks() == null) question.setMarks(1);
        if (question.getNegativeMarks() == null) question.setNegativeMarks(0.0);
        if (question.getDifficultyLevel() == null) question.setDifficultyLevel(2);
        if (question.getAnswerJson() == null) question.setAnswerJson("[]");
        if (question.getOptionsJson() == null) question.setOptionsJson("[]");
        if (question.getNatAnswer() == null) question.setNatAnswer(0.0);
        if (question.getTolerance() == null) question.setTolerance(0.0);
        return repository.save(question);
    }

    public GateQuestion approveQuestion(UUID id) {
        GateQuestion q = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("GATE question not found"));
        q.setIsApproved(true);
        return repository.save(q);
    }

    public void deleteQuestion(UUID id) {
        repository.deleteById(id);
    }

    public GateQuestion updateQuestion(UUID id, GateQuestion question) {
        GateQuestion existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("GATE question not found"));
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
        return repository.save(existing);
    }

    // ---------- Mock-test generation ----------
    public static class MockTestPayload {
        public String mockTestId;
        public String subject;
        public int totalQuestions;
        public int totalMarks;
        public List<MockQuestion> questions = new ArrayList<>();
    }

    public static class MockQuestion {
        public UUID id;
        public String questionText;
        public QuestionType questionType;
        public List<String> options; // for MCQ/MSQ (parsed from optionsJson)
        public Integer marks;
        public Double negativeMarks;
        public Integer difficultyLevel;
        public String yearTag;
        // answer/answerJson intentionally NOT sent to client — kept server-side for scoring
        public String explanation;
    }

    public MockTestPayload generateMockTest(String subject, int questionCount) {
        List<GateQuestion> all = repository.findBySubjectAndIsApprovedTrueOrdered(subject);
        Collections.shuffle(all, new java.util.Random(System.currentTimeMillis()));
        List<GateQuestion> picked = all.stream().limit(Math.max(0, questionCount)).collect(Collectors.toList());

        MockTestPayload payload = new MockTestPayload();
        payload.mockTestId = UUID.randomUUID().toString();
        payload.subject = subject;
        payload.totalQuestions = picked.size();
        payload.totalMarks = picked.stream().mapToInt(q -> q.getMarks() == null ? 1 : q.getMarks()).sum();

        for (GateQuestion q : picked) {
            MockQuestion mq = new MockQuestion();
            mq.id = q.getId();
            mq.questionText = q.getQuestionText();
            mq.questionType = q.getQuestionType();
            mq.options = q.getOptionsList();
            mq.marks = q.getMarks() == null ? 1 : q.getMarks();
            mq.negativeMarks = q.getNegativeMarks() == null ? 0.0 : q.getNegativeMarks();
            mq.difficultyLevel = q.getDifficultyLevel() == null ? 2 : q.getDifficultyLevel();
            mq.yearTag = q.getYearTag();
            mq.explanation = q.getExplanation();
            payload.questions.add(mq);
        }
        return payload;
    }

    // ---------- Scoring ----------
    public static class ScoreResult {
        public int totalQuestions;
        public int attempted;
        public int correct;
        public int wrong;
        public int unattempted;
        public double totalMarksEarned;   // +marks for correct, -negativeMarks for wrong
        public double totalPossibleMarks;
        public double percentage;
        public List<QuestionScore> perQuestion = new ArrayList<>();
    }

    public static class QuestionScore {
        public UUID questionId;
        public QuestionType questionType;
        public List<Integer> userAnswerIndices; // indices selected by user
        public List<Integer> correctAnswerIndices;
        public boolean correct;
        public double marksEarned;
        public String explanation;
    }

    public ScoreResult scoreMockTest(String mockTestId, List<GateQuestion> serverQuestions,
                                     Map<UUID, List<Integer>> userAnswers) {
        ScoreResult result = new ScoreResult();
        result.totalQuestions = serverQuestions.size();
        result.totalPossibleMarks = serverQuestions.stream()
                .mapToInt(q -> q.getMarks() == null ? 1 : q.getMarks()).sum();

        for (GateQuestion q : serverQuestions) {
            QuestionScore qs = new QuestionScore();
            qs.questionId = q.getId();
            qs.questionType = q.getQuestionType();
            qs.correctAnswerIndices = q.getAnswerIndices();
            List<Integer> user = userAnswers.getOrDefault(q.getId(), Collections.emptyList());
            qs.userAnswerIndices = user == null ? Collections.emptyList() : user;

            boolean correct = false;
            double marks = q.getMarks() == null ? 1 : q.getMarks();
            double neg = q.getNegativeMarks() == null ? 0.0 : q.getNegativeMarks();

            switch (q.getQuestionType()) {
                case MCQ:
                    correct = user.size() == 1 &&
                            qs.correctAnswerIndices.size() == 1 &&
                            user.get(0).equals(qs.correctAnswerIndices.get(0));
                    qs.marksEarned = correct ? marks : -neg;
                    break;
                case MSQ:
                    correct = new HashSet<>(user).equals(new HashSet<>(qs.correctAnswerIndices));
                    qs.marksEarned = correct ? marks : -neg;
                    break;
                case NAT:
                    // NAT: answer is a numeric value stored in answerJson[0] as a number string.
                    correct = !user.isEmpty() && q.getNatAnswer() != null &&
                            Math.abs(user.get(0) - q.getNatAnswer()) <= (q.getTolerance() == null ? 0.0 : q.getTolerance());
                    qs.marksEarned = correct ? marks : -neg;
                    break;
            }
            qs.correct = correct;
            qs.explanation = q.getExplanation();
            result.perQuestion.add(qs);

            if (qs.userAnswerIndices.isEmpty()) {
                result.unattempted++;
            } else if (correct) {
                result.correct++;
                result.totalMarksEarned += qs.marksEarned;
            } else {
                result.wrong++;
                result.totalMarksEarned += qs.marksEarned; // negative if wrong
                result.attempted++;
            }
        }
        result.attempted = result.correct + result.wrong;
        result.percentage = result.totalPossibleMarks > 0
                ? (result.totalMarksEarned / result.totalPossibleMarks) * 100.0
                : 0.0;
        return result;
    }
}
