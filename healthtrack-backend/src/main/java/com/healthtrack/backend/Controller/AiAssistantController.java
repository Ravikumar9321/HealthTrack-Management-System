package com.healthtrack.backend.Controller;

import com.healthtrack.backend.DTO.AiChatRequest;
import com.healthtrack.backend.DTO.AiChatResponse;
import com.healthtrack.backend.Service.AiAssistantService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = { "http://localhost:3000", "https://health-track-management-system.vercel.app" })

public class AiAssistantController {

    private final AiAssistantService aiService;

    public AiAssistantController(AiAssistantService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/chat")
    public ResponseEntity<AiChatResponse> chat(
            @Valid @RequestBody AiChatRequest request) {

        String answer = aiService.askQuestion(
                request.question(),
                request.history()
        );

        return ResponseEntity.ok(
                new AiChatResponse(answer)
        );
    }
}