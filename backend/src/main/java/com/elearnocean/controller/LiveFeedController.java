package com.elearnocean.controller;

import com.elearnocean.model.LiveFeed;
import com.elearnocean.repository.LiveFeedRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feed")
@CrossOrigin(origins = "*")
public class LiveFeedController {

    @Autowired
    private LiveFeedRepository liveFeedRepository;

    @GetMapping
    public ResponseEntity<List<LiveFeed>> getLiveFeed() {
        List<LiveFeed> feeds = liveFeedRepository.findAllByOrderByCreatedAtDesc();
        // If empty, return some default live updates for the UI ticker
        if (feeds.isEmpty()) {
            LiveFeed f1 = new LiveFeed();
            f1.setTitle("GATE 2027 CS Mock Test 1 Released");
            f1.setDescription("Practice new AI-driven topicwise questions now.");
            f1.setCategory("GATE");

            LiveFeed f2 = new LiveFeed();
            f2.setTitle("Top MNC Placement Drive - TCS & Infosys");
            f2.setDescription("Aptitude & Coding round materials updated in Placement Hub.");
            f2.setCategory("PLACEMENT");

            LiveFeed f3 = new LiveFeed();
            f3.setTitle("New EBooks Uploaded");
            f3.setDescription("Advanced Data Structures & Algorithms handwritten notes available.");
            f3.setCategory("EBOOKS");

            liveFeedRepository.saveAll(List.of(f1, f2, f3));
            feeds = liveFeedRepository.findAllByOrderByCreatedAtDesc();
        }
        return ResponseEntity.ok(feeds);
    }

    @PostMapping
    public ResponseEntity<LiveFeed> addFeedItem(@RequestBody LiveFeed feed) {
        return ResponseEntity.ok(liveFeedRepository.save(feed));
    }
}
