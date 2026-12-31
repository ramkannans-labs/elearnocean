package com.elearnocean.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * School & 11-12th pillar. Stores only PDF files (NCERT/notes) on disk,
 * with paths + metadata in DB.
 */
@Entity
@Table(name = "schools")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class School {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String subject; // e.g., "Physics", "Chemistry", "Maths"

    @Column(nullable = false)
    private String classLevel; // e.g., "11th", "12th"

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "file_path", nullable = false)
    private String filePath; // PDF path on disk

    @Column(name = "file_type", nullable = false)
    private String fileType = "pdf";

    @Column(name = "file_size_mb")
    private Double fileSizeMb;

    @Column(name = "uploaded_by")
    private String uploadedBy;

    @Column(name = "is_approved", nullable = false, columnDefinition = "boolean default false")
    private boolean isApproved = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public void setIsApproved(boolean isApproved) {
        this.isApproved = isApproved;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
