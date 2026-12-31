package com.elearnocean.service;

import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.io.File;

/**
 * Serves uploaded PDF files from disk so they are never exposed directly via
 * /uploads/**. Files can only be obtained through the authenticated download
 * endpoints on each resource controller.
 */
@Service
public class FileDownloadService {

    private static final String UPLOADS_ROOT = "uploads";
    private static final String UPLOADS_PREFIX = "/uploads/";

    /**
     * Resolves a stored file path (e.g. /uploads/ebooks/foo.pdf) to a file on disk
     * under the uploads root and returns it as a Spring Resource.
     */
    public Resource loadResource(String filePath) {
        if (filePath == null || filePath.isBlank()) {
            throw new IllegalArgumentException("File path is empty");
        }

        String relative = filePath;
        if (relative.startsWith(UPLOADS_PREFIX)) {
            relative = relative.substring(UPLOADS_PREFIX.length());
        } else if (relative.startsWith("/")) {
            relative = relative.substring(1);
        }

        File file = new File(UPLOADS_ROOT, relative);
        if (!file.exists() || !file.isFile()) {
            throw new RuntimeException("File not found on server: " + filePath);
        }

        return new FileSystemResource(file);
    }
}
