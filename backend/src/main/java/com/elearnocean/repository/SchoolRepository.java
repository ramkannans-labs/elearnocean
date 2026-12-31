package com.elearnocean.repository;

import com.elearnocean.model.School;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SchoolRepository extends JpaRepository<School, UUID> {
    List<School> findByIsApprovedTrue();
    List<School> findByClassLevelAndIsApprovedTrue(String classLevel);
    List<School> findByIsApprovedFalse(); // For admin moderation queue
}
