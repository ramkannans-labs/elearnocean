package com.elearnocean.controller;

import com.elearnocean.model.VectorDocument;
import com.elearnocean.service.VectorDocumentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/vectors")
@CrossOrigin(origins = "*")
public class VectorDocumentController {

    @Autowired
    private VectorDocumentService vectorDocumentService;

    @PostMapping
    public ResponseEntity<VectorDocument> createVectorDocument(@RequestBody VectorDocument vectorDocument) {
        VectorDocument saved = vectorDocumentService.saveVectorDocument(vectorDocument);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{id}")
    public ResponseEntity<VectorDocument> getVectorDocumentById(@PathVariable UUID id) {
        try {
            VectorDocument doc = vectorDocumentService.getById(id);
            return ResponseEntity.ok(doc);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/search")
    public ResponseEntity<List<VectorDocument>> searchSimilar(@RequestBody List<Float> embedding) {
        List<VectorDocument> similar = vectorDocumentService.findSimilarVectors(embedding);
        return ResponseEntity.ok(similar);
    }
}
