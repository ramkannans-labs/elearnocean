package com.elearnocean.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.io.File;
import java.nio.file.Path;
import java.nio.file.Paths;

/**
 * Serves uploaded PDF files from disk so they are never exposed directly via
 * /uploads/**. Files can only be obtained through the authenticated download
 * endpoints on each resource controller.
 */
@Service
public class FileDownloadService {

    /**
     * Absolute uploads root on disk. Defaults to <backend>/uploads but can be
     * overridden via the {@code uploads.dir} property (e.g. when running in Docker
     * or from a different working directory).
     */
    @Value("${uploads.dir:}")
    private String uploadsDir;

    /**
     * Resolves a stored file path (e.g. /uploads/ebooks/foo.pdf or uploads/ebooks/foo.pdf)
     * to a file on disk under the uploads root and returns it as a Spring Resource.
     */
    public Resource loadResource(String filePath) {
        if (filePath == null || filePath.isBlank()) {
            throw new IllegalArgumentException("File path is empty");
        }

        String relative = normalizePath(filePath);

        File root = resolveRoot();
        File file = new File(root, relative);
        if (!file.exists() || !file.isFile()) {
            throw new RuntimeException("File not found on server: " + filePath);
        }

        return new FileSystemResource(file);
    }

    /**
     * Strips any leading {@code /uploads/}, {@code uploads/} or bare {@code /}
     * prefix so only the relative path under the uploads root remains.
     */
    private String normalizePath(String filePath) {
        String p = filePath.replace('\\', '/');
        while (p.startsWith("/")) {
            p = p.substring(1);
        }
        if (p.startsWith("uploads/")) {
            p = p.substring("uploads/".length());
        }
        return p;
    }

    private File resolveRoot() {
        if (uploadsDir != null && !uploadsDir.isBlank()) {
            return new File(uploadsDir);
        }
        // Try a few candidate roots so this works regardless of CWD / packaged jar.
        File[] candidates = new File[] {
                new File("uploads"),
                new File(System.getProperty("user.dir"), "uploads"),
                new File("/app/uploads"),
                new File("/app/backend/uploads")
        };
        for (File c : candidates) {
            if (c.exists() && c.isDirectory()) {
                return c;
            }
        }
        try {
            File classDir = Paths.get(getClass().getProtectionDomain()
                    .getCodeSource().getLocation().getPath()).toFile();
            File backendRoot = classDir.getParentFile().getParentFile();
            File f = new File(backendRoot, "uploads");
            if (f.exists() && f.isDirectory()) {
                return f;
            }
        } catch (Exception ignored) {
        }
        return new File("uploads");
    }
}
