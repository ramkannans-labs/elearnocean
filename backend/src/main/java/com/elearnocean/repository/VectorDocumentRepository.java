package com.elearnocean.repository;

import com.elearnocean.model.VectorDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface VectorDocumentRepository extends JpaRepository<VectorDocument, UUID> {
    // Find by embedding vector similarity (will be implemented with pgvector)
    java.util.List<VectorDocument> findByEmbeddingSimilarTo(java.util.List<Float> embedding);
}