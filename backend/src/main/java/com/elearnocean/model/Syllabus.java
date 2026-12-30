package com.elearnocean.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "syllabus")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Syllabus {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String subject; // e.g., "Mathematics", "Physics", "Computer Science"

    @Column(nullable = false)
    private String department; // e.g., "CSE", "ECE", "Mechanical"

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "file_path", nullable = false)
    private String filePath; // Stores PDF file path/URL

    @Column(name = "file_type", nullable = false)
    private String fileType = "pdf"; // Enforced: only pdf allowed

    @Column(name = "file_size_mb")
    private Double fileSizeMb;

    @Column(name = "uploaded_by")
    private String uploadedBy;

    @Column(name = "is_approved", nullable = false, columnDefinition = "boolean default false")
    private boolean isApproved = false; // Admin approval required

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Explicit setters for boolean fields to avoid Lombok is/set naming ambiguity
    public void setIsApproved(boolean isApproved) {
        this.isApproved = isApproved;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
