package com.elearnocean.controller;

import com.elearnocean.model.School;
import com.elearnocean.service.SchoolService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/schools")
@CrossOrigin(origins = "*")
public class SchoolController {

    @Autowired
    private SchoolService schoolService;

    @GetMapping
    public ResponseEntity<List<School>> getApprovedSchools() {
        return ResponseEntity.ok(schoolService.getApprovedSchools());
    }

    @GetMapping("/admin/pending")
    public ResponseEntity<List<School>> getPendingSchools() {
        return ResponseEntity.ok(schoolService.getPendingModeration());
    }

    @PostMapping("/upload")
    public ResponseEntity<School> uploadSchool(@RequestBody School school) {
        return ResponseEntity.ok(schoolService.submitSchool(school));
    }

    @PutMapping("/admin/approve/{id}")
    public ResponseEntity<School> approveSchool(@PathVariable UUID id) {
        return ResponseEntity.ok(schoolService.approveSchool(id));
    }

    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Void> deleteSchool(@PathVariable UUID id) {
        schoolService.deleteSchool(id);
        return ResponseEntity.ok().build();
    }
}
