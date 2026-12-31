package com.elearnocean.service;

import com.elearnocean.model.Placement;
import com.elearnocean.repository.PlacementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class PlacementService {

    @Autowired
    private PlacementRepository placementRepository;

    public List<Placement> getApprovedPlacements() {
        return placementRepository.findByIsApprovedTrue();
    }

    public List<Placement> getPendingModeration() {
        return placementRepository.findByIsApprovedFalse();
    }

    public Placement getById(java.util.UUID id) {
        return placementRepository.findById(id).orElseThrow(() -> new RuntimeException("Placement not found"));
    }

    public Placement submitPlacement(Placement placement) {
        if (placement.getFilePath() == null || !placement.getFilePath().toLowerCase().endsWith(".pdf")) {
            throw new RuntimeException("Only PDF files are allowed for placement resources.");
        }
        placement.setIsApproved(false);
        return placementRepository.save(placement);
    }

    public Placement approvePlacement(UUID id) {
        Placement placement = placementRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Placement resource not found"));
        placement.setIsApproved(true);
        return placementRepository.save(placement);
    }

    public void deletePlacement(UUID id) {
        placementRepository.deleteById(id);
    }
}
