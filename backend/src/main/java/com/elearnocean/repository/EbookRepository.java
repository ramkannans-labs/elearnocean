package com.elearnocean.repository;

import com.elearnocean.model.Ebook;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface EbookRepository extends JpaRepository<Ebook, UUID> {
    List<Ebook> findByIsApprovedTrue();
    List<Ebook> findByDepartmentAndIsApprovedTrue(String department);
    List<Ebook> findByIsApprovedFalse(); // For admin moderation queue
}
