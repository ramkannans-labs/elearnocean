package com.elearnocean.controller;

import com.elearnocean.model.Syllabus;
import com.elearnocean.service.SyllabusService;
import com.elearnocean.service.FileDownloadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/syllabus")
@CrossOrigin(origins = "*")
public class SyllabusController {

    @Autowired
    private SyllabusService syllabusService;

    @Autowired
    private FileDownloadService fileDownloadService;

    @GetMapping
    public ResponseEntity<List<Syllabus>> getApprovedSyllabus() {
        return ResponseEntity.ok(syllabusService.getApprovedSyllabus());
    }

    @GetMapping("/admin/pending")
    public ResponseEntity<List<Syllabus>> getPendingSyllabus() {
        return ResponseEntity.ok(syllabusService.getPendingModeration());
    }

    @PostMapping("/upload")
    public ResponseEntity<Syllabus> uploadSyllabus(@RequestBody Syllabus syllabus) {
        return ResponseEntity.ok(syllabusService.submitSyllabus(syllabus));
    }

    @PutMapping("/admin/approve/{id}")
    public ResponseEntity<Syllabus> approveSyllabus(@PathVariable UUID id) {
        return ResponseEntity.ok(syllabusService.approveSyllabus(id));
    }

    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Void> deleteSyllabus(@PathVariable UUID id) {
        syllabusService.deleteSyllabus(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> downloadSyllabus(@PathVariable UUID id) {
        Syllabus syllabus = syllabusService.getApprovedSyllabus().stream()
                .filter(s -> s.getId().equals(id)).findFirst().orElse(null);
        if (syllabus == null) {
            syllabus = syllabusService.getPendingModeration().stream()
                    .filter(s -> s.getId().equals(id)).findFirst().orElse(null);
        }
        if (syllabus == null) {
            return ResponseEntity.notFound().build();
        }
        Resource resource = fileDownloadService.loadResource(syllabus.getFilePath());
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\"" + syllabus.getTitle() + ".pdf\"")
                .body(resource);
    }
}
