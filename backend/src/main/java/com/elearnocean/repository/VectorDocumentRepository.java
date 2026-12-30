package com.elearnocean.repository;

import com.elearnocean.model.VectorDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface VectorDocumentRepository extends JpaRepository<VectorDocument, UUID> {
    @Query(value = "SELECT * FROM vector_documents ORDER BY embedding <=> :embedding LIMIT 5", nativeQuery = true)
    List<VectorDocument> findSimilarEmbeddings(List<Float> embedding);
}