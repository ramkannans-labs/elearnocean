package com.elearnocean.repository;

import com.elearnocean.model.Placement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PlacementRepository extends JpaRepository<Placement, UUID> {
    List<Placement> findByIsApprovedTrue();
    List<Placement> findByCategoryAndIsApprovedTrue(String category);
    List<Placement> findByIsApprovedFalse(); // For admin moderation queue
}
