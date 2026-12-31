package com.elearnocean.repository;

import com.elearnocean.model.GateQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface GateQuestionRepository extends JpaRepository<GateQuestion, UUID> {

    List<GateQuestion> findBySubjectAndIsApprovedTrue(String subject);

    List<GateQuestion> findByIsApprovedTrue();

    @Query("SELECT q FROM GateQuestion q WHERE q.subject = :subject AND q.isApproved = true ORDER BY q.difficultyLevel, q.createdAt")
    List<GateQuestion> findBySubjectAndIsApprovedTrueOrdered(@Param("subject") String subject);

    List<GateQuestion> findByIsApprovedFalse();
}