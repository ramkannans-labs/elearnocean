package com.elearnocean.controller;

import com.elearnocean.model.Ebook;
import com.elearnocean.service.EbookService;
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
@RequestMapping("/api/ebooks")
@CrossOrigin(origins = "*")
public class EbookController {

    @Autowired
    private EbookService ebookService;

    @Autowired
    private FileDownloadService fileDownloadService;

    @GetMapping
    public ResponseEntity<List<Ebook>> getApprovedEbooks() {
        return ResponseEntity.ok(ebookService.getApprovedEbooks());
    }

    @GetMapping("/admin/pending")
    public ResponseEntity<List<Ebook>> getPendingEbooks() {
        return ResponseEntity.ok(ebookService.getPendingModeration());
    }

    @PostMapping("/upload")
    public ResponseEntity<Ebook> uploadEbook(@RequestBody Ebook ebook) {
        return ResponseEntity.ok(ebookService.submitEbook(ebook));
    }

    @PutMapping("/admin/approve/{id}")
    public ResponseEntity<Ebook> approveEbook(@PathVariable UUID id) {
        return ResponseEntity.ok(ebookService.approveEbook(id));
    }

    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Void> deleteEbook(@PathVariable UUID id) {
        ebookService.deleteEbook(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> downloadEbook(@PathVariable UUID id) {
        Ebook entity = ebookService.getById(id);
        Resource resource = fileDownloadService.loadResource(entity.getFilePath());
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\""+entity.getTitle()+".pdf\"")
                .body(resource);
    }
}
