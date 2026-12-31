package com.elearnocean.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * eBooks & Library pillar. Stores only PDF files on disk (backend/uploads/),
 * with the file path and metadata persisted here.
 */
@Entity
@Table(name = "ebooks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Ebook {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String title;

    @Column(length = 1000)
    private String author;

    @Column(nullable = false)
    private String subject; // e.g., "Operating Systems", "Mathematics"

    @Column(nullable = false)
    private String department; // e.g., "CSE", "ECE"

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "file_path", nullable = false)
    private String filePath; // PDF path on disk, e.g. uploads/ebooks/...

    @Column(name = "file_type", nullable = false)
    private String fileType = "pdf"; // Enforced: only pdf allowed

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

    // Explicit setters for boolean fields to avoid Lombok is/set naming ambiguity
    public void setIsApproved(boolean isApproved) {
        this.isApproved = isApproved;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
