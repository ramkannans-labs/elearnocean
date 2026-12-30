package com.elearnocean.repository;

import com.elearnocean.model.LiveFeed;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface LiveFeedRepository extends JpaRepository<LiveFeed, UUID> {
    List<LiveFeed> findAllByOrderByCreatedAtDesc();
}
