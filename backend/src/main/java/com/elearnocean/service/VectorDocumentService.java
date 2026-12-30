package com.elearnocean.service;

import com.elearnocean.model.VectorDocument;
import com.elearnocean.repository.VectorDocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class VectorDocumentService {

    @Autowired
    private VectorDocumentRepository vectorDocumentRepository;

    public VectorDocument saveVectorDocument(VectorDocument vectorDocument) {
        return vectorDocumentRepository.save(vectorDocument);
    }

    public List<VectorDocument> findSimilarVectors(java.util.List<Float> embedding) {
        return vectorDocumentRepository.findByEmbeddingSimilarTo(embedding);
    }

    public VectorDocument getById(UUID id) {
        return vectorDocumentRepository.findById(id).orElseThrow(() -> new RuntimeException("VectorDocument not found"));
    }
}