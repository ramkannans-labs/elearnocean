package com.elearnocean.repository;

import com.elearnocean.model.Syllabus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SyllabusRepository extends JpaRepository<Syllabus, UUID> {
    List<Syllabus> findByIsApprovedTrue();
    List<Syllabus> findByDepartmentAndIsApprovedTrue(String department);
    List<Syllabus> findByIsApprovedFalse(); // For admin moderation queue
}
