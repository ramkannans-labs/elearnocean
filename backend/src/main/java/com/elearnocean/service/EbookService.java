package com.elearnocean.service;

import com.elearnocean.model.Ebook;
import com.elearnocean.repository.EbookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class EbookService {

    @Autowired
    private EbookRepository ebookRepository;

    public List<Ebook> getApprovedEbooks() {
        return ebookRepository.findByIsApprovedTrue();
    }

    public List<Ebook> getPendingModeration() {
        return ebookRepository.findByIsApprovedFalse();
    }

    public Ebook getById(java.util.UUID id) {
        return ebookRepository.findById(id).orElseThrow(() -> new RuntimeException("Ebook not found"));
    }

    public Ebook submitEbook(Ebook ebook) {
        if (ebook.getFilePath() == null || !ebook.getFilePath().toLowerCase().endsWith(".pdf")) {
            throw new RuntimeException("Only PDF files are allowed for ebooks.");
        }
        ebook.setIsApproved(false);
        return ebookRepository.save(ebook);
    }

    public Ebook approveEbook(UUID id) {
        Ebook ebook = ebookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ebook not found"));
        ebook.setIsApproved(true);
        return ebookRepository.save(ebook);
    }

    public void deleteEbook(UUID id) {
        ebookRepository.deleteById(id);
    }
}
