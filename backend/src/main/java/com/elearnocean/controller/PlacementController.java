package com.elearnocean.controller;

import com.elearnocean.model.Placement;
import com.elearnocean.service.PlacementService;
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
@RequestMapping("/api/placements")
@CrossOrigin(origins = "*")
public class PlacementController {

    @Autowired
    private PlacementService placementService;

    @Autowired
    private FileDownloadService fileDownloadService;

    @GetMapping
    public ResponseEntity<List<Placement>> getApprovedPlacements() {
        return ResponseEntity.ok(placementService.getApprovedPlacements());
    }

    @GetMapping("/admin/pending")
    public ResponseEntity<List<Placement>> getPendingPlacements() {
        return ResponseEntity.ok(placementService.getPendingModeration());
    }

    @PostMapping("/upload")
    public ResponseEntity<Placement> uploadPlacement(@RequestBody Placement placement) {
        return ResponseEntity.ok(placementService.submitPlacement(placement));
    }

    @PutMapping("/admin/approve/{id}")
    public ResponseEntity<Placement> approvePlacement(@PathVariable UUID id) {
        return ResponseEntity.ok(placementService.approvePlacement(id));
    }

    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Void> deletePlacement(@PathVariable UUID id) {
        placementService.deletePlacement(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> downloadPlacement(@PathVariable UUID id) {
        Placement entity = placementService.getById(id);
        Resource resource = fileDownloadService.loadResource(entity.getFilePath());
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\""+entity.getTitle()+".pdf\"")
                .body(resource);
    }
}
